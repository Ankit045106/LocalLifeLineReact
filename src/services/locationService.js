
export const getMyPosition = () => {
  return new Promise((resolve, reject) => {

    if (!navigator.geolocation) {
      reject("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp
        });
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject("User denied location access");
            break;
          case error.POSITION_UNAVAILABLE:
            reject("Location information unavailable");
            break;
          case error.TIMEOUT:
            reject("Location request timed out");
            break;
          default:
            reject("Unknown location error");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
};
