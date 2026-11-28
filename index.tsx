
const TIME_ZONE = "America/Chicago";

const originalDateTimeFormat = Intl.DateTimeFormat;
const originalToLocaleString = Date.prototype.toLocaleString;
const originalToLocaleDateString = Date.prototype.toLocaleDateString;
const originalToLocaleTimeString = Date.prototype.toLocaleTimeString;

export function start() {
  Intl.DateTimeFormat = new Proxy(originalDateTimeFormat, {
    construct(target, args) {
      const options = args[1] || {};

      return new target(args[0], {
        ...options,
        timeZone: options.timeZone || TIME_ZONE
      });
    }
  });

  Date.prototype.toLocaleString = function (locales, options) {
    return originalToLocaleString.call(this, locales, {
      ...options,
      timeZone: options?.timeZone || TIME_ZONE
    });
  };

  Date.prototype.toLocaleDateString = function (locales, options) {
    return originalToLocaleDateString.call(this, locales, {
      ...options,
      timeZone: options?.timeZone || TIME_ZONE
    });
  };

  Date.prototype.toLocaleTimeString = function (locales, options) {
    return originalToLocaleTimeString.call(this, locales, {
      ...options,
      timeZone: options?.timeZone || TIME_ZONE
    });
  };
}

export function stop() {
  Intl.DateTimeFormat = originalDateTimeFormat;
  Date.prototype.toLocaleString = originalToLocaleString;
  Date.prototype.toLocaleDateString = originalToLocaleDateString;
  Date.prototype.toLocaleTimeString = originalToLocaleTimeString;
}
