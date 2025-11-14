import { Counter } from "./Counter";
import { VisibilityToggle } from "./VisibilityToggle";

// @ts-expect-error
globalThis.__webpack_require__ = function (moduleName) {
  switch (moduleName) {
    case "tekito-na-module-id":
      return {
        Counter,
        VisibilityToggle,
      };
    default:
      throw new Error(`Unknown module: ${moduleName}`);
  }
};

// @ts-expect-error
globalThis.__webpack_chunk_load__ = async function () {};

// @ts-expect-error
globalThis.__webpack_get_script_filename__ = function () {};

export {};
