import { useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';

export interface LivePlaceSummary {
  id: string;
  displayName: string;
  formattedAddress?: string;
  primaryType?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsURI?: string;
  photoUrl?: string;
  photoAttribution?: string;
  lat?: number;
  lng?: number;
}

export interface LiveLocationIntel {
  loading: boolean;
  elevationMeters: number | null;
  elevationResolution: number | null;
  streetViewAvailable: boolean;
  streetViewPanoId: string | null;
  streetViewDescription: string | null;
  streetViewLocation: { lat: number; lng: number } | null;
  primaryPlace: LivePlaceSummary | null;
  nearbyPlaces: LivePlaceSummary[];
  error: string | null;
}

const INITIAL_INTEL: LiveLocationIntel = {
  loading: false,
  elevationMeters: null,
  elevationResolution: null,
  streetViewAvailable: false,
  streetViewPanoId: null,
  streetViewDescription: null,
  streetViewLocation: null,
  primaryPlace: null,
  nearbyPlaces: [],
  error: null,
};

function mapPlaceToSummary(p: google.maps.places.Place): LivePlaceSummary {
  let photoUrl: string | undefined;
  let photoAttribution: string | undefined;
  try {
    const firstPhoto = p.photos?.[0];
    if (firstPhoto && typeof firstPhoto.getURI === 'function') {
      photoUrl = firstPhoto.getURI({ maxWidth: 680, maxHeight: 420 });
      const author = firstPhoto.authorAttributions?.[0];
      if (author?.displayName) {
        photoAttribution = author.displayName;
      }
    }
  } catch {
    // Photo URI unavailable
  }

  return {
    id: p.id,
    displayName: p.displayName ?? 'Unnamed Location',
    formattedAddress: p.formattedAddress ?? undefined,
    primaryType: p.primaryTypeDisplayName ?? p.primaryType ?? undefined,
    rating: typeof p.rating === 'number' ? p.rating : undefined,
    userRatingCount:
      typeof p.userRatingCount === 'number' ? p.userRatingCount : undefined,
    googleMapsURI: p.googleMapsURI ?? undefined,
    photoUrl,
    photoAttribution,
    lat: p.location ? p.location.lat() : undefined,
    lng: p.location ? p.location.lng() : undefined,
  };
}

/**
 * Fetches live Google Maps Platform geographical data for any coordinate along 32°N–34°N:
 * - ElevationService (exact altitude in meters)
 * - StreetViewService (checks real Street View panorama availability)
 * - Places API (New) via Place.searchByText / Place.searchNearby
 *
 * Uses primitive dependency keys, in-flight deduplication, and latched error caching
 * so requests never loop or auto-retry.
 */
export function useLiveLocationIntel(
  lat: number | null,
  lng: number | null,
  placeQuery?: string | null
): LiveLocationIntel {
  const elevationLib = useMapsLibrary('elevation');
  const streetViewLib = useMapsLibrary('streetView');
  const placesLib = useMapsLibrary('places');

  const [intel, setIntel] = useState<LiveLocationIntel>(INITIAL_INTEL);

  const cacheRef = useRef<Record<string, LiveLocationIntel>>({});
  const lastKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(
    null
  );

  const latRounded = lat !== null ? Number(lat.toFixed(4)) : null;
  const lngRounded = lng !== null ? Number(lng.toFixed(4)) : null;
  const queryNorm = placeQuery ?? '';

  useEffect(() => {
    if (latRounded === null || lngRounded === null) {
      setIntel(INITIAL_INTEL);
      return;
    }

    const requestKey = `${latRounded},${lngRounded}|${queryNorm}|${Boolean(elevationLib)}|${Boolean(streetViewLib)}|${Boolean(placesLib)}`;

    if (cacheRef.current[requestKey]) {
      setIntel(cacheRef.current[requestKey]);
      return;
    }

    if (lastKeyRef.current === requestKey) {
      return;
    }

    // Wait until at least one library is ready
    if (!elevationLib && !streetViewLib && !placesLib) {
      return;
    }

    let cancelled = false;
    setIntel((prev) => ({ ...prev, loading: true, error: null }));

    const run = async () => {
      const result: LiveLocationIntel = {
        ...INITIAL_INTEL,
        loading: false,
      };

      const tasks: Promise<void>[] = [];

      // 1. Live Elevation API
      if (elevationLib) {
        tasks.push(
          (async () => {
            try {
              const elevator = new elevationLib.ElevationService();
              const resp = await elevator.getElevationForLocations({
                locations: [{ lat: latRounded, lng: lngRounded }],
              });
              const first = resp.results?.[0];
              if (first) {
                result.elevationMeters = first.elevation;
                result.elevationResolution = first.resolution ?? null;
              }
            } catch {
              // Elevation unavailable (e.g., network or restricted key)
            }
          })()
        );
      }

      // 2. Live Street View Panorama check (search within 1,500m radius)
      if (streetViewLib) {
        tasks.push(
          (async () => {
            try {
              const sv = new streetViewLib.StreetViewService();
              const resp = await sv.getPanorama({
                location: { lat: latRounded, lng: lngRounded },
                radius: 1500,
                source: streetViewLib.StreetViewSource.DEFAULT,
              });
              const loc = resp.data?.location;
              if (loc?.pano) {
                result.streetViewAvailable = true;
                result.streetViewPanoId = loc.pano;
                result.streetViewDescription =
                  loc.shortDescription || loc.description || null;
                if (loc.latLng) {
                  result.streetViewLocation = {
                    lat: loc.latLng.lat(),
                    lng: loc.latLng.lng(),
                  };
                }
              }
            } catch {
              result.streetViewAvailable = false;
            }
          })()
        );
      }

      // 3. Live Places API (New) — searchByText for curated landmark or searchNearby for free-clicked points
      if (placesLib) {
        tasks.push(
          (async () => {
            try {
              if (queryNorm) {
                const { places } = await placesLib.Place.searchByText({
                  textQuery: queryNorm,
                  fields: [
                    'id',
                    'displayName',
                    'formattedAddress',
                    'primaryType',
                    'primaryTypeDisplayName',
                    'rating',
                    'userRatingCount',
                    'googleMapsURI',
                    'photos',
                    'location',
                  ],
                  locationBias: {
                    center: { lat: latRounded, lng: lngRounded },
                    radius: 25000,
                  },
                  maxResultCount: 4,
                  language: 'en',
                });
                if (places && places.length > 0) {
                  result.primaryPlace = mapPlaceToSummary(places[0]);
                  result.nearbyPlaces = places.slice(1).map(mapPlaceToSummary);
                }
              } else {
                const { places } = await placesLib.Place.searchNearby({
                  fields: [
                    'id',
                    'displayName',
                    'formattedAddress',
                    'primaryType',
                    'primaryTypeDisplayName',
                    'rating',
                    'userRatingCount',
                    'googleMapsURI',
                    'photos',
                    'location',
                  ],
                  locationRestriction: {
                    center: { lat: latRounded, lng: lngRounded },
                    radius: 15000,
                  },
                  maxResultCount: 5,
                  language: 'en',
                });
                if (places && places.length > 0) {
                  result.primaryPlace = mapPlaceToSummary(places[0]);
                  result.nearbyPlaces = places.slice(1).map(mapPlaceToSummary);
                }
              }
            } catch {
              // Empty / oceanic area or Places API not enabled on project
            }
          })()
        );
      }

      await Promise.all(tasks);

      if (!cancelled) {
        lastKeyRef.current = requestKey;
        cacheRef.current[requestKey] = result;
        setIntel(result);
      }
    };

    const existing = inFlightRef.current;
    const promise =
      existing && existing.key === requestKey ? existing.promise : run();

    if (!existing || existing.key !== requestKey) {
      inFlightRef.current = { key: requestKey, promise };
    }

    promise.finally(() => {
      if (inFlightRef.current?.key === requestKey) {
        inFlightRef.current = null;
      }
    });

    return () => {
      cancelled = true;
    };
  }, [latRounded, lngRounded, queryNorm, elevationLib, streetViewLib, placesLib]);

  return intel;
}

export interface SearchPrediction {
  placeId: string;
  mainText: string;
  secondaryText: string;
  toPlace: () => google.maps.places.Place;
}

/**
 * Debounced Places API (New) AutocompleteSuggestion search using session tokens
 * so users can search any city, island, desert, or landmark and jump straight to it.
 */
export function useBandPlaceSearch(query: string, centerLng: number) {
  const placesLib = useMapsLibrary('places');
  const [predictions, setPredictions] = useState<SearchPrediction[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const sessionTokenRef =
    useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const lastFetchedQueryRef = useRef<string>('');

  const trimmed = query.trim();
  const lngBucket = Math.round(centerLng / 15) * 15;

  useEffect(() => {
    if (!placesLib || trimmed.length < 2) {
      setPredictions([]);
      setSearching(false);
      setSearchError(null);
      return;
    }

    const key = `${trimmed.toLowerCase()}|${lngBucket}`;
    if (lastFetchedQueryRef.current === key) {
      return;
    }

    let cancelled = false;
    setSearching(true);
    setSearchError(null);

    const timer = window.setTimeout(async () => {
      try {
        if (!sessionTokenRef.current) {
          sessionTokenRef.current =
            new placesLib.AutocompleteSessionToken();
        }
        const { suggestions } =
          await placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: trimmed,
            sessionToken: sessionTokenRef.current,
            locationBias: {
              center: { lat: 33.0, lng: lngBucket },
              radius: 50000,
            },
            language: 'en',
          });

        if (cancelled) return;
        lastFetchedQueryRef.current = key;

        const mapped: SearchPrediction[] = [];
        for (const s of suggestions ?? []) {
          const pred = s.placePrediction;
          if (!pred) continue;
          mapped.push({
            placeId: pred.placeId,
            mainText: pred.mainText?.text ?? pred.text.text,
            secondaryText: pred.secondaryText?.text ?? '',
            toPlace: () => pred.toPlace(),
          });
        }
        setPredictions(mapped.slice(0, 6));
      } catch (err) {
        if (cancelled) return;
        lastFetchedQueryRef.current = key;
        console.error('Autocomplete search failed:', err);
        setSearchError('Unable to load place suggestions right now.');
        setPredictions([]);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 340);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [placesLib, trimmed, lngBucket]);

  const consumePlaceCoordinates = async (
    prediction: SearchPrediction
  ): Promise<{ lat: number; lng: number; name: string } | null> => {
    try {
      const place = prediction.toPlace();
      await place.fetchFields({
        fields: ['location', 'displayName'],
      });
      // Reset session token after completing a session
      sessionTokenRef.current = null;
      if (place.location) {
        return {
          lat: place.location.lat(),
          lng: place.location.lng(),
          name: place.displayName ?? prediction.mainText,
        };
      }
      return null;
    } catch (err) {
      console.error('Place fetchFields failed:', err);
      return null;
    }
  };

  return { predictions, searching, searchError, consumePlaceCoordinates };
}
