#!/usr/bin/env node
import { createRequire as __granthiaaiCreateRequire } from "node:module";
const require = __granthiaaiCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/error.js
var require_error = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/error.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.UnsupportedAlgorithmError = exports.CryptoError = exports.LengthOrHashMismatchError = exports.UnsignedMetadataError = exports.RepositoryError = exports.ValueError = void 0;
    var ValueError = class extends Error {
    };
    exports.ValueError = ValueError;
    var RepositoryError = class extends Error {
    };
    exports.RepositoryError = RepositoryError;
    var UnsignedMetadataError = class extends RepositoryError {
    };
    exports.UnsignedMetadataError = UnsignedMetadataError;
    var LengthOrHashMismatchError = class extends RepositoryError {
    };
    exports.LengthOrHashMismatchError = LengthOrHashMismatchError;
    var CryptoError = class extends Error {
    };
    exports.CryptoError = CryptoError;
    var UnsupportedAlgorithmError = class extends CryptoError {
    };
    exports.UnsupportedAlgorithmError = UnsupportedAlgorithmError;
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/guard.js
var require_guard = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/guard.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isDefined = isDefined;
    exports.isObject = isObject2;
    exports.isStringArray = isStringArray;
    exports.isObjectArray = isObjectArray;
    exports.isStringRecord = isStringRecord;
    exports.isObjectRecord = isObjectRecord;
    function isDefined(val) {
      return val !== void 0;
    }
    function isObject2(value) {
      return typeof value === "object" && value !== null;
    }
    function isStringArray(value) {
      return Array.isArray(value) && value.every((v) => typeof v === "string");
    }
    function isObjectArray(value) {
      return Array.isArray(value) && value.every(isObject2);
    }
    function isStringRecord(value) {
      return typeof value === "object" && value !== null && Object.keys(value).every((k) => typeof k === "string") && Object.values(value).every((v) => typeof v === "string");
    }
    function isObjectRecord(value) {
      return typeof value === "object" && value !== null && Object.keys(value).every((k) => typeof k === "string") && Object.values(value).every((v) => typeof v === "object" && v !== null);
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+canonical-json@2.0.0/node_modules/@tufjs/canonical-json/lib/index.js
var require_lib = __commonJS({
  "../../node_modules/.pnpm/@tufjs+canonical-json@2.0.0/node_modules/@tufjs/canonical-json/lib/index.js"(exports, module) {
    "use strict";
    var COMMA = ",";
    var COLON = ":";
    var LEFT_SQUARE_BRACKET = "[";
    var RIGHT_SQUARE_BRACKET = "]";
    var LEFT_CURLY_BRACKET = "{";
    var RIGHT_CURLY_BRACKET = "}";
    function canonicalize(object2) {
      const buffer = [];
      if (typeof object2 === "string") {
        buffer.push(canonicalizeString(object2));
      } else if (typeof object2 === "boolean") {
        buffer.push(JSON.stringify(object2));
      } else if (Number.isInteger(object2)) {
        buffer.push(JSON.stringify(object2));
      } else if (object2 === null) {
        buffer.push(JSON.stringify(object2));
      } else if (Array.isArray(object2)) {
        buffer.push(LEFT_SQUARE_BRACKET);
        let first = true;
        object2.forEach((element) => {
          if (!first) {
            buffer.push(COMMA);
          }
          first = false;
          buffer.push(canonicalize(element));
        });
        buffer.push(RIGHT_SQUARE_BRACKET);
      } else if (typeof object2 === "object") {
        buffer.push(LEFT_CURLY_BRACKET);
        let first = true;
        Object.keys(object2).sort().forEach((property) => {
          if (!first) {
            buffer.push(COMMA);
          }
          first = false;
          buffer.push(canonicalizeString(property));
          buffer.push(COLON);
          buffer.push(canonicalize(object2[property]));
        });
        buffer.push(RIGHT_CURLY_BRACKET);
      } else {
        throw new TypeError("cannot encode " + object2.toString());
      }
      return buffer.join("");
    }
    function canonicalizeString(string4) {
      const escapedString = string4.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      return '"' + escapedString + '"';
    }
    module.exports = {
      canonicalize
    };
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/verify.js
var require_verify = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/verify.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.verifySignature = void 0;
    var canonical_json_1 = require_lib();
    var crypto_1 = __importDefault(__require("crypto"));
    var verifySignature = (metaDataSignedData, key, signature) => {
      const canonicalData = Buffer.from((0, canonical_json_1.canonicalize)(metaDataSignedData));
      return crypto_1.default.verify(key.hashAlgorithm, canonicalData, key, Buffer.from(signature, "hex"));
    };
    exports.verifySignature = verifySignature;
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/index.js
var require_utils = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.crypto = exports.guard = void 0;
    exports.guard = __importStar(require_guard());
    exports.crypto = __importStar(require_verify());
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/base.js
var require_base = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/base.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Signed = exports.MetadataKind = void 0;
    exports.isMetadataKind = isMetadataKind;
    var util_1 = __importDefault(__require("util"));
    var error_1 = require_error();
    var utils_1 = require_utils();
    var SPECIFICATION_VERSION = ["1", "0", "31"];
    var MetadataKind;
    (function(MetadataKind2) {
      MetadataKind2["Root"] = "root";
      MetadataKind2["Timestamp"] = "timestamp";
      MetadataKind2["Snapshot"] = "snapshot";
      MetadataKind2["Targets"] = "targets";
    })(MetadataKind || (exports.MetadataKind = MetadataKind = {}));
    function isMetadataKind(value) {
      return typeof value === "string" && Object.values(MetadataKind).includes(value);
    }
    var Signed = class _Signed {
      specVersion;
      expires;
      version;
      unrecognizedFields;
      constructor(options) {
        this.specVersion = options.specVersion || SPECIFICATION_VERSION.join(".");
        const specList = this.specVersion.split(".");
        if (!(specList.length === 2 || specList.length === 3) || !specList.every((item) => isNumeric(item))) {
          throw new error_1.ValueError("Failed to parse specVersion");
        }
        if (specList[0] != SPECIFICATION_VERSION[0]) {
          throw new error_1.ValueError("Unsupported specVersion");
        }
        this.expires = options.expires;
        this.version = options.version;
        this.unrecognizedFields = options.unrecognizedFields || {};
      }
      equals(other) {
        if (!(other instanceof _Signed)) {
          return false;
        }
        return this.specVersion === other.specVersion && this.expires === other.expires && this.version === other.version && util_1.default.isDeepStrictEqual(this.unrecognizedFields, other.unrecognizedFields);
      }
      isExpired(referenceTime) {
        if (!referenceTime) {
          referenceTime = /* @__PURE__ */ new Date();
        }
        return referenceTime >= new Date(this.expires);
      }
      static commonFieldsFromJSON(data) {
        const { spec_version, expires, version: version2, ...rest } = data;
        if (!utils_1.guard.isDefined(spec_version)) {
          throw new error_1.ValueError("spec_version is not defined");
        } else if (typeof spec_version !== "string") {
          throw new TypeError("spec_version must be a string");
        }
        if (!utils_1.guard.isDefined(expires)) {
          throw new error_1.ValueError("expires is not defined");
        } else if (!(typeof expires === "string")) {
          throw new TypeError("expires must be a string");
        } else if (Number.isNaN(new Date(expires).getTime())) {
          throw new error_1.ValueError("Failed to parse expires");
        }
        if (!utils_1.guard.isDefined(version2)) {
          throw new error_1.ValueError("version is not defined");
        } else if (!(typeof version2 === "number")) {
          throw new TypeError("version must be a number");
        }
        return {
          specVersion: spec_version,
          expires,
          version: version2,
          unrecognizedFields: rest
        };
      }
    };
    exports.Signed = Signed;
    function isNumeric(str) {
      return !isNaN(Number(str));
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/file.js
var require_file = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/file.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TargetFile = exports.MetaFile = void 0;
    var crypto_1 = __importDefault(__require("crypto"));
    var util_1 = __importDefault(__require("util"));
    var error_1 = require_error();
    var utils_1 = require_utils();
    var MetaFile = class _MetaFile {
      version;
      length;
      hashes;
      unrecognizedFields;
      constructor(opts) {
        if (opts.version <= 0) {
          throw new error_1.ValueError("Metafile version must be at least 1");
        }
        if (opts.length !== void 0) {
          validateLength(opts.length);
        }
        this.version = opts.version;
        this.length = opts.length;
        this.hashes = opts.hashes;
        this.unrecognizedFields = opts.unrecognizedFields || {};
      }
      equals(other) {
        if (!(other instanceof _MetaFile)) {
          return false;
        }
        return this.version === other.version && this.length === other.length && util_1.default.isDeepStrictEqual(this.hashes, other.hashes) && util_1.default.isDeepStrictEqual(this.unrecognizedFields, other.unrecognizedFields);
      }
      verify(data) {
        if (this.length !== void 0) {
          if (data.length !== this.length) {
            throw new error_1.LengthOrHashMismatchError(`Expected length ${this.length} but got ${data.length}`);
          }
        }
        if (this.hashes) {
          Object.entries(this.hashes).forEach(([key, value]) => {
            let hash2;
            try {
              hash2 = crypto_1.default.createHash(key);
            } catch (e) {
              throw new error_1.LengthOrHashMismatchError(`Hash algorithm ${key} not supported`);
            }
            const observedHash = hash2.update(data).digest("hex");
            if (observedHash !== value) {
              throw new error_1.LengthOrHashMismatchError(`Expected hash ${value} but got ${observedHash}`);
            }
          });
        }
      }
      toJSON() {
        const json2 = {
          version: this.version,
          ...this.unrecognizedFields
        };
        if (this.length !== void 0) {
          json2.length = this.length;
        }
        if (this.hashes) {
          json2.hashes = this.hashes;
        }
        return json2;
      }
      static fromJSON(data) {
        const { version: version2, length, hashes, ...rest } = data;
        if (typeof version2 !== "number") {
          throw new TypeError("version must be a number");
        }
        if (utils_1.guard.isDefined(length) && typeof length !== "number") {
          throw new TypeError("length must be a number");
        }
        if (utils_1.guard.isDefined(hashes) && !utils_1.guard.isStringRecord(hashes)) {
          throw new TypeError("hashes must be string keys and values");
        }
        return new _MetaFile({
          version: version2,
          length,
          hashes,
          unrecognizedFields: rest
        });
      }
    };
    exports.MetaFile = MetaFile;
    var TargetFile = class _TargetFile {
      length;
      path;
      hashes;
      unrecognizedFields;
      constructor(opts) {
        validateLength(opts.length);
        this.length = opts.length;
        this.path = opts.path;
        this.hashes = opts.hashes;
        this.unrecognizedFields = opts.unrecognizedFields || {};
      }
      get custom() {
        const custom2 = this.unrecognizedFields["custom"];
        if (!custom2 || Array.isArray(custom2) || !(typeof custom2 === "object")) {
          return {};
        }
        return custom2;
      }
      equals(other) {
        if (!(other instanceof _TargetFile)) {
          return false;
        }
        return this.length === other.length && this.path === other.path && util_1.default.isDeepStrictEqual(this.hashes, other.hashes) && util_1.default.isDeepStrictEqual(this.unrecognizedFields, other.unrecognizedFields);
      }
      async verify(stream) {
        let observedLength = 0;
        const digests = Object.keys(this.hashes).reduce((acc, key) => {
          try {
            acc[key] = crypto_1.default.createHash(key);
          } catch (e) {
            throw new error_1.LengthOrHashMismatchError(`Hash algorithm ${key} not supported`);
          }
          return acc;
        }, {});
        for await (const chunk of stream) {
          observedLength += chunk.length;
          Object.values(digests).forEach((digest) => {
            digest.update(chunk);
          });
        }
        if (observedLength !== this.length) {
          throw new error_1.LengthOrHashMismatchError(`Expected length ${this.length} but got ${observedLength}`);
        }
        Object.entries(digests).forEach(([key, value]) => {
          const expected = this.hashes[key];
          const actual = value.digest("hex");
          if (actual !== expected) {
            throw new error_1.LengthOrHashMismatchError(`Expected hash ${expected} but got ${actual}`);
          }
        });
      }
      toJSON() {
        return {
          length: this.length,
          hashes: this.hashes,
          ...this.unrecognizedFields
        };
      }
      static fromJSON(path, data) {
        const { length, hashes, ...rest } = data;
        if (typeof length !== "number") {
          throw new TypeError("length must be a number");
        }
        if (!utils_1.guard.isStringRecord(hashes)) {
          throw new TypeError("hashes must have string keys and values");
        }
        return new _TargetFile({
          length,
          path,
          hashes,
          unrecognizedFields: rest
        });
      }
    };
    exports.TargetFile = TargetFile;
    function validateLength(length) {
      if (length < 0) {
        throw new error_1.ValueError("Length must be at least 0");
      }
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/oid.js
var require_oid = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/oid.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.encodeOIDString = encodeOIDString;
    var ANS1_TAG_OID = 6;
    function encodeOIDString(oid) {
      const parts = oid.split(".");
      const first = parseInt(parts[0], 10) * 40 + parseInt(parts[1], 10);
      const rest = [];
      parts.slice(2).forEach((part) => {
        const bytes = encodeVariableLengthInteger(parseInt(part, 10));
        rest.push(...bytes);
      });
      const der = Buffer.from([first, ...rest]);
      return Buffer.from([ANS1_TAG_OID, der.length, ...der]);
    }
    function encodeVariableLengthInteger(value) {
      const bytes = [];
      let mask = 0;
      do {
        bytes.unshift(value & 127 | mask);
        value >>= 7;
        mask = 128;
      } while (value > 0);
      return bytes;
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/key.js
var require_key = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/utils/key.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPublicKey = getPublicKey;
    var crypto_1 = __importDefault(__require("crypto"));
    var error_1 = require_error();
    var oid_1 = require_oid();
    var ASN1_TAG_SEQUENCE = 48;
    var ANS1_TAG_BIT_STRING = 3;
    var NULL_BYTE = 0;
    var OID_EDDSA = "1.3.101.112";
    var OID_EC_PUBLIC_KEY = "1.2.840.10045.2.1";
    var OID_EC_CURVE_P256V1 = "1.2.840.10045.3.1.7";
    var OID_EC_CURVE_P384 = "1.3.132.0.34";
    var PEM_HEADER = "-----BEGIN PUBLIC KEY-----";
    function getPublicKey(keyInfo) {
      switch (keyInfo.keyType) {
        case "rsa":
          return getRSAPublicKey(keyInfo);
        case "ed25519":
          return getED25519PublicKey(keyInfo);
        case "ecdsa":
        case "ecdsa-sha2-nistp256":
        case "ecdsa-sha2-nistp384":
          return getECDCSAPublicKey(keyInfo);
        default:
          throw new error_1.UnsupportedAlgorithmError(`Unsupported key type: ${keyInfo.keyType}`);
      }
    }
    function getRSAPublicKey(keyInfo) {
      if (!keyInfo.keyVal.startsWith(PEM_HEADER)) {
        throw new error_1.CryptoError("Invalid key format");
      }
      const key = crypto_1.default.createPublicKey(keyInfo.keyVal);
      switch (keyInfo.scheme) {
        case "rsassa-pss-sha256":
        case "rsassa-pss-sha384":
        case "rsassa-pss-sha512":
          return {
            key,
            hashAlgorithm: keyInfo.scheme.slice("rsassa-pss-".length),
            padding: crypto_1.default.constants.RSA_PKCS1_PSS_PADDING
          };
        default:
          throw new error_1.UnsupportedAlgorithmError(`Unsupported RSA scheme: ${keyInfo.scheme}`);
      }
    }
    function getED25519PublicKey(keyInfo) {
      let key;
      if (keyInfo.keyVal.startsWith(PEM_HEADER)) {
        key = crypto_1.default.createPublicKey(keyInfo.keyVal);
      } else {
        if (!isHex(keyInfo.keyVal)) {
          throw new error_1.CryptoError("Invalid key format");
        }
        key = crypto_1.default.createPublicKey({
          key: ed25519.hexToDER(keyInfo.keyVal),
          format: "der",
          type: "spki"
        });
      }
      return { key };
    }
    function getECDCSAPublicKey(keyInfo) {
      let namedCurve;
      let curveOID;
      let hashAlgorithm;
      switch (keyInfo.scheme) {
        case "ecdsa-sha2-nistp256":
          namedCurve = "prime256v1";
          curveOID = OID_EC_CURVE_P256V1;
          hashAlgorithm = "sha256";
          break;
        case "ecdsa-sha2-nistp384":
          namedCurve = "secp384r1";
          curveOID = OID_EC_CURVE_P384;
          hashAlgorithm = "sha384";
          break;
        default:
          throw new error_1.UnsupportedAlgorithmError(`Unsupported ECDSA scheme: ${keyInfo.scheme}`);
      }
      if (keyInfo.keyType !== "ecdsa" && keyInfo.keyType !== keyInfo.scheme) {
        throw new error_1.CryptoError("ECDSA key type does not match scheme");
      }
      let key;
      if (keyInfo.keyVal.startsWith(PEM_HEADER)) {
        key = crypto_1.default.createPublicKey(keyInfo.keyVal);
      } else {
        if (!isHex(keyInfo.keyVal)) {
          throw new error_1.CryptoError("Invalid key format");
        }
        key = crypto_1.default.createPublicKey({
          key: ecdsa.hexToDER(keyInfo.keyVal, curveOID),
          format: "der",
          type: "spki"
        });
      }
      if (key.asymmetricKeyType !== "ec" || key.asymmetricKeyDetails?.namedCurve !== namedCurve) {
        throw new error_1.CryptoError("ECDSA key curve does not match scheme");
      }
      return { key, hashAlgorithm };
    }
    var ed25519 = {
      // Translates a hex key into a crypto KeyObject
      // https://keygen.sh/blog/how-to-use-hexadecimal-ed25519-keys-in-node/
      hexToDER: (hex3) => {
        const key = Buffer.from(hex3, "hex");
        const oid = (0, oid_1.encodeOIDString)(OID_EDDSA);
        const elements = Buffer.concat([
          Buffer.concat([
            Buffer.from([ASN1_TAG_SEQUENCE]),
            Buffer.from([oid.length]),
            oid
          ]),
          Buffer.concat([
            Buffer.from([ANS1_TAG_BIT_STRING]),
            Buffer.from([key.length + 1]),
            Buffer.from([NULL_BYTE]),
            key
          ])
        ]);
        const der = Buffer.concat([
          Buffer.from([ASN1_TAG_SEQUENCE]),
          Buffer.from([elements.length]),
          elements
        ]);
        return der;
      }
    };
    var ecdsa = {
      hexToDER: (hex3, curveOID) => {
        const key = Buffer.from(hex3, "hex");
        const bitString = Buffer.concat([
          Buffer.from([ANS1_TAG_BIT_STRING]),
          Buffer.from([key.length + 1]),
          Buffer.from([NULL_BYTE]),
          key
        ]);
        const oids = Buffer.concat([
          (0, oid_1.encodeOIDString)(OID_EC_PUBLIC_KEY),
          (0, oid_1.encodeOIDString)(curveOID)
        ]);
        const oidSequence = Buffer.concat([
          Buffer.from([ASN1_TAG_SEQUENCE]),
          Buffer.from([oids.length]),
          oids
        ]);
        const der = Buffer.concat([
          Buffer.from([ASN1_TAG_SEQUENCE]),
          Buffer.from([oidSequence.length + bitString.length]),
          oidSequence,
          bitString
        ]);
        return der;
      }
    };
    var isHex = (key) => /^[0-9a-fA-F]+$/.test(key);
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/key.js
var require_key2 = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/key.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Key = void 0;
    var util_1 = __importDefault(__require("util"));
    var error_1 = require_error();
    var utils_1 = require_utils();
    var key_1 = require_key();
    var Key = class _Key {
      keyID;
      keyType;
      scheme;
      keyVal;
      unrecognizedFields;
      constructor(options) {
        const { keyID, keyType, scheme, keyVal, unrecognizedFields } = options;
        this.keyID = keyID;
        this.keyType = keyType;
        this.scheme = scheme;
        this.keyVal = keyVal;
        this.unrecognizedFields = unrecognizedFields || {};
      }
      // Verifies the that the metadata.signatures contains a signature made with
      // this key and is correctly signed.
      verifySignature(metadata) {
        const signature = metadata.signatures[this.keyID];
        if (!signature)
          throw new error_1.UnsignedMetadataError("no signature for key found in metadata");
        if (!this.keyVal.public)
          throw new error_1.UnsignedMetadataError("no public key found");
        const publicKey = (0, key_1.getPublicKey)({
          keyType: this.keyType,
          scheme: this.scheme,
          keyVal: this.keyVal.public
        });
        const signedData = metadata.signed.toJSON();
        try {
          if (!utils_1.crypto.verifySignature(signedData, publicKey, signature.sig)) {
            throw new error_1.UnsignedMetadataError(`failed to verify ${this.keyID} signature`);
          }
        } catch (error2) {
          if (error2 instanceof error_1.UnsignedMetadataError) {
            throw error2;
          }
          throw new error_1.UnsignedMetadataError(`failed to verify ${this.keyID} signature`);
        }
      }
      equals(other) {
        if (!(other instanceof _Key)) {
          return false;
        }
        return this.keyID === other.keyID && this.keyType === other.keyType && this.scheme === other.scheme && util_1.default.isDeepStrictEqual(this.keyVal, other.keyVal) && util_1.default.isDeepStrictEqual(this.unrecognizedFields, other.unrecognizedFields);
      }
      toJSON() {
        return {
          keytype: this.keyType,
          scheme: this.scheme,
          keyval: this.keyVal,
          ...this.unrecognizedFields
        };
      }
      static fromJSON(keyID, data) {
        const { keytype, scheme, keyval, ...rest } = data;
        if (typeof keytype !== "string") {
          throw new TypeError("keytype must be a string");
        }
        if (typeof scheme !== "string") {
          throw new TypeError("scheme must be a string");
        }
        if (!utils_1.guard.isStringRecord(keyval)) {
          throw new TypeError("keyval must be a string record");
        }
        return new _Key({
          keyID,
          keyType: keytype,
          scheme,
          keyVal: keyval,
          unrecognizedFields: rest
        });
      }
    };
    exports.Key = Key;
  }
});

// ../../node_modules/.pnpm/minimatch@11.0.28/node_modules/minimatch/dist/commonjs/index.min.js
var require_index_min = __commonJS({
  "../../node_modules/.pnpm/minimatch@11.0.28/node_modules/minimatch/dist/commonjs/index.min.js"(exports) {
    "use strict";
    var e = (e2, t2) => () => (t2 || (e2((t2 = { exports: {} }).exports, t2, t2.exports), e2 = null), t2.exports);
    var t = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.range = e2.balanced = void 0, e2.balanced = (n2, r2, i2) => {
        let a2 = n2 instanceof RegExp ? t2(n2, i2) : n2, o2 = r2 instanceof RegExp ? t2(r2, i2) : r2, s2 = a2 !== null && o2 != null && (0, e2.range)(a2, o2, i2);
        return s2 && { start: s2[0], end: s2[1], pre: i2.slice(0, s2[0]), body: i2.slice(s2[0] + a2.length, s2[1]), post: i2.slice(s2[1] + o2.length) };
      };
      let t2 = (e3, t3) => {
        let n2 = t3.match(e3);
        return n2 ? n2[0] : null;
      };
      e2.range = (e3, t3, n2) => {
        let r2, i2, a2, o2, s2, c2 = n2.indexOf(e3), l2 = n2.indexOf(t3, c2 + 1), u2 = c2;
        if (c2 >= 0 && l2 > 0) {
          if (e3 === t3) return [c2, l2];
          for (r2 = [], a2 = n2.length; u2 >= 0 && !s2; ) {
            if (u2 === c2) r2.push(u2), c2 = n2.indexOf(e3, u2 + 1);
            else if (r2.length === 1) {
              let e4 = r2.pop();
              e4 !== void 0 && (s2 = [e4, l2]);
            } else (i2 = r2.pop()) !== void 0 && i2 < a2 && (a2 = i2, o2 = l2), l2 = n2.indexOf(t3, u2 + 1);
            u2 = c2 < l2 && c2 >= 0 ? c2 : l2;
          }
          r2.length && o2 !== void 0 && (s2 = [a2, o2]);
        }
        return s2;
      };
    }));
    var n = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.EXPANSION_MAX_STEPS = e2.EXPANSION_MAX_REWRITES = e2.EXPANSION_MAX_DEPTH = e2.EXPANSION_MAX_LENGTH = e2.EXPANSION_MAX = void 0, e2.expand = N2, e2.default = N2;
      let n2 = t(), r2 = `\0SLASH` + Math.random().toFixed(16) + ``, i2 = `\0OPEN` + Math.random().toFixed(16) + ``, a2 = `\0CLOSE` + Math.random().toFixed(16) + ``, o2 = `\0COMMA` + Math.random().toFixed(16) + ``, s2 = `\0PERIOD` + Math.random().toFixed(16) + ``, c2 = `\0RCLOS` + Math.random().toFixed(16) + ``, l2 = new RegExp(r2, `g`), u2 = new RegExp(i2, `g`), d2 = new RegExp(a2, `g`), f2 = new RegExp(o2, `g`), p2 = new RegExp(s2, `g`), m2 = new RegExp(c2, `g`), h2 = /\\\\/g, g2 = /\\{/g, _2 = /\\}/g, v2 = /\\,/g, y2 = /\\\./g;
      e2.EXPANSION_MAX = 1e5, e2.EXPANSION_MAX_LENGTH = 4e6, e2.EXPANSION_MAX_DEPTH = 1e3, e2.EXPANSION_MAX_REWRITES = 1e3, e2.EXPANSION_MAX_STEPS = 2e7;
      function b2(e3) {
        return isNaN(e3) ? e3.charCodeAt(0) : parseInt(e3, 10);
      }
      function x2(e3) {
        return e3.indexOf(`\0`) === -1 ? e3 : e3.replace(l2, `\\`).replace(u2, `{`).replace(d2, `}`).replace(m2, `}`).replace(f2, `,`).replace(p2, `.`);
      }
      function S2(e3, t2) {
        for (let n3 = 0; n3 < t2.length; n3++) e3.push(t2[n3]);
      }
      function C2(e3, t2) {
        return t2.escaped || t2.rewrote ? x2(e3).length : e3.length;
      }
      function w2(e3, t2, r3) {
        if (r3.remaining < 0) return;
        let i3 = (0, n2.range)(`{`, `}`, t2), a3 = i3 !== void 0 && t2.indexOf(`{`) < i3[0];
        if (r3.remaining -= i3 && !a3 ? i3[1] + 1 : e3.length, !(!i3 || r3.remaining < 0)) return { end: i3[1], pre: e3.slice(0, i3[0]), body: e3.slice(i3[0] + 1, i3[1]), post: e3.slice(i3[1] + 1), unmatched: a3 };
      }
      function T2(e3, t2) {
        t2.remaining -= e3.length;
        let n3 = [];
        for (let t3 = 0; t3 < e3.length; t3++) {
          let r4 = e3.charCodeAt(t3);
          r4 === 123 ? n3.push(t3) : r4 === 125 && n3.length && n3.pop();
        }
        let r3 = ``, i3 = 0;
        for (let t3 = 0; t3 < n3.length; t3++) {
          let a3 = n3[t3];
          r3 += e3.slice(i3, a3) + `\0`, i3 = a3 + 1;
        }
        return r3 + e3.slice(i3);
      }
      function E2(e3, t2) {
        if (t2.remaining -= e3.length, t2.remaining < 0) return false;
        let n3 = false;
        for (let t3 = e3.length - 1; t3 >= 0; t3--) {
          let r3 = e3.charCodeAt(t3);
          if (r3 === 125) n3 = true;
          else if (r3 === 10 || r3 === 13 || r3 === 8232 || r3 === 8233) n3 = false;
          else if (r3 === 44 && n3 && e3.charCodeAt(t3 + 1) !== 44) return true;
        }
        return false;
      }
      let D2 = /^[-+]?\d+\.\.[-+]?\d+(?:\.\.[-+]?\d+)?$/, O2 = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.[-+]?\d+)?$/;
      function k2(e3, t2, n3) {
        if (e3.indexOf(`..`) === -1 || (n3.remaining -= e3.length, n3.remaining < 0)) return `none`;
        let r3 = [], i3 = false;
        for (let n4 = 0; n4 < e3.length; n4++) {
          let a3 = e3.charCodeAt(n4);
          if (a3 === 123) {
            let t3 = r3[r3.length - 1];
            t3 && (t3.hasChild = true), r3.push({ start: n4, dollar: n4 > 0 && e3.charCodeAt(n4 - 1) === 36, hasChild: false, hasSeqDots: false, hasValid: false });
          } else if (a3 === 125) {
            let a4 = r3.pop();
            if (!a4) continue;
            let o3 = r3.length + 1, s3 = false;
            if (!a4.dollar) {
              if (a4.hasChild) s3 = !a4.hasSeqDots && a4.hasValid;
              else if (a4.hasSeqDots && o3 <= t2) {
                let t3 = e3.slice(a4.start + 1, n4);
                s3 = D2.test(t3) || O2.test(t3);
              }
            }
            if (s3) {
              let e4 = r3[r3.length - 1];
              e4 ? e4.hasValid = true : i3 = true;
            }
          } else if (a3 === 46 && e3.charCodeAt(n4 + 1) === 46) {
            let t3 = r3[r3.length - 1];
            if (t3) e3.charCodeAt(n4 + 2) !== 125 && !e3.startsWith(c2, n4 + 2) && (t3.hasSeqDots = true);
            else if (n4 + 2 < e3.length && !e3.startsWith(c2, n4 + 2)) return `topLevelSeq`;
          }
        }
        return i3 ? `nestedSeq` : `none`;
      }
      function A2(e3, t2) {
        let n3 = Math.min(e3.length, t2.remaining + 1), r3 = 0, i3 = false;
        for (let a3 = 0; a3 < n3; a3++) {
          let n4 = e3.charCodeAt(a3);
          if (n4 === 123) r3++;
          else if (n4 === 125) {
            if (r3 > 0) r3--;
            else if (i3) return t2.remaining -= a3 + 1, a3;
          } else r3 === 0 && (n4 === 44 || n4 === 46 && e3.charCodeAt(a3 + 1) === 46 && e3.charCodeAt(a3 + 2) !== 125 && !e3.startsWith(c2, a3 + 2)) && (i3 = true);
        }
        return t2.remaining -= e3.length, -1;
      }
      function j2(e3, t2) {
        let n3 = [], r3 = ``;
        for (; ; ) {
          let i3 = w2(e3, e3, t2);
          if (t2.remaining < 0) return;
          if (!i3) {
            let t3 = e3.split(`,`);
            return t3[0] = r3 + t3[0], S2(n3, t3), n3;
          }
          let { pre: a3, body: o3, post: s3 } = i3, c3 = a3.split(`,`);
          if (c3[0] = r3 + c3[0], c3[c3.length - 1] += `{` + o3 + `}`, !s3.length) return S2(n3, c3), n3;
          r3 = c3.pop(), S2(n3, c3), e3 = s3;
        }
      }
      function M2(e3, t2) {
        return e3 === void 0 || isNaN(e3) ? t2 : e3;
      }
      function N2(t2, n3 = {}) {
        var c3;
        if (!t2) return [];
        let l3 = M2(n3.max, e2.EXPANSION_MAX), u3 = M2(n3.maxLength, e2.EXPANSION_MAX_LENGTH), d3 = M2(n3.maxDepth, e2.EXPANSION_MAX_DEPTH), f3 = M2(n3.maxRewrites, e2.EXPANSION_MAX_REWRITES), p3 = M2(n3.maxSteps, e2.EXPANSION_MAX_STEPS);
        t2.slice(0, 2) === `{}` && (t2 = `\\{\\}` + t2.slice(2));
        let m3 = (c3 = t2).indexOf(`\\`) === -1 ? c3 : c3.replace(h2, r2).replace(g2, i2).replace(_2, a2).replace(v2, o2).replace(y2, s2), b3 = { remaining: p3, rewrote: false, escaped: m3 !== t2 }, S3 = B2(m3, l3, u3, d3, 0, f3, b3, true);
        return m3 === t2 && !b3.rewrote ? S3 : S3.map(x2);
      }
      function P2(e3) {
        return `{` + e3 + `}`;
      }
      function F2(e3) {
        return /^-?0\d/.test(e3);
      }
      function I2(e3, t2) {
        return e3 <= t2;
      }
      function L2(e3, t2) {
        return e3 >= t2;
      }
      function R2(e3, t2, n3, r3, i3, a3, o3, s3, c3 = []) {
        let l3 = [], u3 = 0, d3, f3 = s3.escaped || s3.rewrote, p3 = C2(n3, s3), m3 = [], h3 = [];
        e: for (let s4 = 0; s4 < e3.length; s4++) {
          let g3 = e3[s4] + n3, _3 = f3 ? (t2[s4] ?? e3[s4].length) + p3 : g3.length, v3 = r3, y3 = m3;
          o3 && !g3 && (v3 = d3 ||= r3.filter((e4) => e4), y3 = h3);
          for (let e4 = 0; e4 < v3.length; e4++) {
            if (l3.length >= i3) break e;
            let t3 = v3[e4], n4 = _3 + (f3 ? y3[e4] ??= x2(t3).length : t3.length);
            if (u3 + n4 > a3) break e;
            l3.push(g3 + t3), f3 && c3.push(n4), u3 += n4;
          }
        }
        return s3.remaining -= l3.length, l3;
      }
      function z3(e3, t2, n3, r3, i3) {
        let a3 = e3.split(/\.\./), o3 = [];
        if (a3[0] === void 0 || a3[1] === void 0) return o3;
        let s3 = b2(a3[0]), c3 = b2(a3[1]), l3 = Math.max(a3[0].length, a3[1].length), u3 = a3.length === 3 && a3[2] !== void 0 ? Math.max(Math.abs(b2(a3[2])), 1) : 1, d3 = I2;
        c3 < s3 && (u3 *= -1, d3 = L2);
        let f3 = F2(a3[0]) || F2(a3[1]), p3 = f3 ? l3 : 1, m3 = 0;
        for (let e4 = s3; d3(e4, c3) && o3.length < n3; e4 += u3) {
          if (i3.remaining -= p3, i3.remaining < 0) return;
          let n4;
          if (t2) (n4 = String.fromCharCode(e4)) === `\\` && (n4 = ``);
          else if (n4 = String(e4), f3) {
            let t3 = l3 - n4.length;
            if (t3 > 0) {
              let r4 = Array(t3 + 1).join(`0`);
              n4 = e4 < 0 ? `-` + r4 + n4.slice(1) : r4 + n4;
            }
          }
          if (m3 + n4.length > r3) break;
          o3.push(n4), m3 += n4.length;
        }
        return o3;
      }
      function B2(e3, t2, n3, r3, i3, a3, o3, s3) {
        if (o3.remaining -= 16, i3 > r3) return [e3];
        let l3 = [``], u3 = [], d3 = 0, f3 = false, p3 = true, m3 = e3, h3 = false, g3 = false, _3 = ``;
        for (; ; ) {
          let v3 = w2(e3, m3, o3);
          if (!v3) {
            let r4 = _3 + e3;
            return R2(l3, u3, r4, [``], t2, n3, f3, o3);
          }
          v3.unmatched && (m3 = T2(m3, o3));
          let y3 = _3 + v3.pre, b3 = () => R2(l3, u3, y3 + `{` + v3.body + `}` + v3.post, [``], t2, n3, f3, o3);
          if (/\$$/.test(v3.pre)) {
            _3 = ``;
            let r4 = [];
            if (l3 = R2(l3, u3, y3 + `{` + v3.body + `}`, [``], t2, n3, f3 && !v3.post.length, o3, r4), u3 = r4, p3 = false, !v3.post.length) break;
            e3 = v3.post, m3 = m3.slice(v3.end + 1);
            continue;
          }
          let x3 = D2.test(v3.body), S3 = O2.test(v3.body), M3 = x3 || S3, N3 = v3.body.indexOf(`,`) >= 0, F3;
          if (!M3 && !N3) {
            let x4 = k2(v3.body, r3 - i3, o3);
            if (o3.remaining < 0) return b3();
            if (v3.post.length && x4 !== `topLevelSeq`) {
              if (!h3 && d3 < a3) {
                if (E2(v3.post, o3)) {
                  d3++, o3.rewrote = true, e3 = v3.pre + `{` + v3.body + c2 + v3.post, m3 = m3.slice(0, v3.end) + c2 + m3.slice(v3.end + 1), s3 = true;
                  continue;
                }
                if (o3.remaining < 0) return b3();
                h3 = true;
              }
              if (!g3) {
                let t3 = A2(v3.post, o3);
                if (o3.remaining < 0) return b3();
                if (t3 >= 0) {
                  p3 = false, _3 = y3 + `{` + v3.body + `}` + v3.post.slice(0, t3 + 1), e3 = v3.post.slice(t3 + 1), m3 = m3.slice(v3.end + 1 + t3 + 1);
                  continue;
                }
                g3 = true;
              }
            }
            if (x4 === `nestedSeq`) {
              let s4 = B2(v3.body, t2, n3, r3, i3 + 1, a3, o3, false);
              if (o3.remaining < 0) return b3();
              _3 = ``, p3 = false;
              let c3 = [], d4 = R2(l3, u3, y3, s4.map(P2), t2, n3, f3 && !v3.post.length, o3, c3);
              if (o3.remaining < 0) return b3();
              if (l3 = d4, u3 = c3, !v3.post.length) break;
              e3 = v3.post, m3 = m3.slice(v3.end + 1);
              continue;
            }
            p3 = false, _3 = y3 + `{` + v3.body + `}`, e3 = v3.post, m3 = m3.slice(v3.end + 1);
            continue;
          }
          if (_3 = ``, p3 &&= (f3 = s3 && !M3, false), M3) {
            if (!(F3 = z3(v3.body, S3, t2, n3, o3))) return b3();
          } else {
            let s4 = j2(v3.body, o3);
            if (!s4) return b3();
            if (s4.length === 1 && s4[0] !== void 0) {
              if (s4 = B2(s4[0], t2, n3, r3, i3 + 1, a3, o3, false).map(P2), o3.remaining < 0) return b3();
              if (s4.length === 1) {
                let r4 = [], i4 = R2(l3, u3, y3 + s4[0], [``], t2, n3, f3 && !v3.post.length, o3, r4);
                if (o3.remaining < 0) return b3();
                if (l3 = i4, u3 = r4, !v3.post.length) break;
                e3 = v3.post, m3 = m3.slice(v3.end + 1);
                continue;
              }
            }
            let c3 = f3 && !v3.post.length && !y3;
            for (let e4 = 0; c3 && e4 < l3.length; e4++) l3[e4] && (c3 = false);
            F3 = [];
            let d4 = 0;
            e: for (let e4 = 0; e4 < s4.length; e4++) {
              let l4 = B2(s4[e4], t2, n3, r3, i3 + 1, a3, o3, false);
              if (o3.remaining < 0) return b3();
              for (let e5 = 0; e5 < l4.length; e5++) {
                let r4 = l4[e5];
                if (c3 && !r4) continue;
                let i4 = C2(r4, o3);
                if (F3.length >= t2 || d4 + i4 > n3) break e;
                F3.push(r4), d4 += i4;
              }
            }
          }
          let I3 = [], L3 = R2(l3, u3, y3, F3, t2, n3, f3 && !v3.post.length, o3, I3);
          if (o3.remaining < 0) return b3();
          if (l3 = L3, u3 = I3, !v3.post.length) break;
          e3 = v3.post, m3 = m3.slice(v3.end + 1);
        }
        return l3;
      }
    }));
    var r = /* @__PURE__ */ e(((e2) => {
      var t2 = (e3, t3) => () => (t3 || (e3((t3 = { exports: {} }).exports, t3, t3.exports), e3 = null), t3.exports), n2 = /* @__PURE__ */ t2(((e3) => {
        Object.defineProperty(e3, "__esModule", { value: true }), e3.numericRange = void 0;
        let t3 = (e4, t4) => e4 === t4 ? { t: `lit`, ch: String(e4) } : { t: `class`, re: RegExp(`^[${e4}-${t4}]$`) }, n3 = (e4, n4) => n4.map((n5) => [t3(e4, e4), ...n5]), r3 = (e4, i4) => {
          let a3 = 0;
          for (; a3 < e4.length && e4[a3] === i4[a3]; ) a3++;
          if (a3) {
            let n4 = Array.from(e4.slice(0, a3), (e5) => t3(+e5, +e5));
            return r3(e4.slice(a3), i4.slice(a3)).map((e5) => [...n4, ...e5]);
          }
          if (!e4) return [[]];
          let o3 = +e4[0], s3 = +i4[0], c3 = e4.slice(1), l3 = i4.slice(1), u3 = `0`.repeat(c3.length), d3 = `9`.repeat(c3.length), f3 = [];
          c3 !== u3 && f3.push(...n3(o3++, r3(c3, d3)));
          let p3 = l3 === d3 ? [] : n3(s3--, r3(u3, l3));
          return o3 <= s3 && f3.push([t3(o3, s3), ...Array.from(c3, () => t3(0, 9))]), f3.push(...p3), f3;
        }, i3 = (e4, t4, n4) => {
          if (n4) return r3(String(e4).padStart(n4, `0`), String(t4).padStart(n4, `0`));
          let i4 = [];
          for (let n5 = String(e4).length; n5 <= String(t4).length; n5++) {
            let a3 = Math.max(e4, n5 === 1 ? 0 : 10 ** (n5 - 1)), o3 = Math.min(t4, 10 ** n5 - 1);
            i4.push(...r3(String(a3), String(o3)));
          }
          return i4;
        };
        e3.numericRange = (e4, t4) => {
          let n4 = Number(e4), r4 = Number(t4);
          if (!Number.isSafeInteger(n4) || !Number.isSafeInteger(r4)) return;
          n4 > r4 && ([n4, r4] = [r4, n4]);
          let a3 = /^-?0\d/.test(e4) || /^-?0\d/.test(t4) ? Math.max(e4.length, t4.length) : 0, o3 = [];
          if (n4 < 0) {
            let e5 = i3(Math.max(-r4, 1), -n4, a3 && a3 - 1);
            o3.push(...e5.map((e6) => [{ t: `lit`, ch: `-` }, ...e6]));
          }
          return r4 >= 0 && o3.push(...i3(Math.max(n4, 0), r4, a3)), o3;
        };
      })), r2 = /* @__PURE__ */ t2(((e3) => {
        Object.defineProperty(e3, "__esModule", { value: true }), e3.parseClass = void 0;
        let t3 = { "[:alnum:]": [`\\p{L}\\p{Nl}\\p{Nd}`], "[:alpha:]": [`\\p{L}\\p{Nl}`], "[:ascii:]": [`\\x00-\\x7f`], "[:blank:]": [`\\p{Zs}\\t`], "[:cntrl:]": [`\\p{Cc}`], "[:digit:]": [`\\p{Nd}`], "[:graph:]": [`\\p{Z}\\p{C}`, true], "[:lower:]": [`\\p{Ll}`], "[:print:]": [`\\p{C}`, true], "[:punct:]": [`\\p{P}\\p{S}`], "[:space:]": [`\\p{Z}\\t\\r\\n\\v\\f`], "[:upper:]": [`\\p{Lu}`], "[:word:]": [`\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}`], "[:xdigit:]": [`A-Fa-f0-9`] }, n3 = (e4) => e4.replace(/[[\]\\^-]/g, `\\$&`), r3 = /$./;
        e3.parseClass = (e4, i3, a3 = false, o3) => {
          let s3 = (e5) => {
            let t4 = o3 ? e5.normalize(o3) : e5;
            return [...t4].length === 1 ? t4 : e5;
          }, c3 = i3;
          if (e4.charAt(c3) !== `[`) throw Error(`not in a brace expression`);
          let l3 = [], u3 = [], d3 = c3 + 1, f3 = false, p3 = false, m3 = false, h3 = c3, g3 = ``;
          e: for (; d3 < e4.length; ) {
            let i4 = String.fromCodePoint(e4.codePointAt(d3));
            if ((i4 === `!` || i4 === `^`) && d3 === c3 + 1) {
              m3 = true, d3++;
              continue;
            }
            if (i4 === `]` && f3 && !p3) {
              h3 = d3 + 1;
              break;
            }
            if (f3 = true, i4 === `\\` && !p3) {
              p3 = true, d3++;
              continue;
            }
            if (i4 === `[` && !p3) {
              for (let [n4, [i5, a5]] of Object.entries(t3)) if (e4.startsWith(n4, d3)) {
                if (g3) return [r3, e4.length - c3];
                d3 += n4.length, a5 ? u3.push(i5) : l3.push(i5);
                continue e;
              }
            }
            p3 = false;
            let a4 = s3(i4);
            g3 ? (a4.codePointAt(0) > g3.codePointAt(0) ? l3.push(n3(g3) + `-` + n3(a4)) : a4 === g3 && l3.push(n3(a4)), g3 = ``, d3 += i4.length) : e4.startsWith(`-]`, d3 + i4.length) ? (l3.push(n3(a4 + `-`)), d3 += i4.length + 1) : e4.startsWith(`-`, d3 + i4.length) ? (g3 = a4, d3 += i4.length + 1) : (l3.push(n3(a4)), d3 += i4.length);
          }
          if (h3 < d3) return [r3, 0];
          if (!l3.length && !u3.length) return [r3, e4.length - c3];
          let _3 = `[` + (m3 ? `^` : ``) + l3.join(``) + `]`, v3 = `[` + (m3 ? `` : `^`) + u3.join(``) + `]`, y3 = `^` + (l3.length && u3.length ? `(` + _3 + `|` + v3 + `)` : l3.length ? _3 : v3);
          return [new RegExp(y3, a3 ? `iu` : `u`), h3 - c3];
        };
      }));
      Object.defineProperty(e2, "__esModule", { value: true }), e2.Matcher = void 0;
      let i2 = n2(), a2 = r2(), o2 = { t: `match`, id: 0 }, s2 = (e3) => ({ t: `lit`, ch: e3 }), c2 = (e3) => e3.replace(/[\\^$.*+?()[\]{}|/]/g, `\\$&`), l2 = (e3) => RegExp(`^${c2(e3)}$`, `iu`), u2 = /* @__PURE__ */ new Map(), d2 = (e3) => {
        let t3 = u2.get(e3);
        return t3 || (t3 = l2(e3), u2.size >= 1e3 && u2.clear(), u2.set(e3, t3)), t3;
      }, f2 = (e3, t3) => {
        if (t3 === e3.ch) return true;
        if (!e3.re) return false;
        let n3 = t3.charCodeAt(0);
        if (n3 >= 128) return e3.re.test(t3);
        let r3 = e3.ascii ??= /* @__PURE__ */ new Uint8Array(128);
        return r3[n3] ||= e3.re.test(t3) ? 1 : 2, r3[n3] === 1;
      }, p2 = (e3, t3, n3, r3, o3) => {
        let c3 = [];
        for (let l3 = 0; l3 < e3.length; ) {
          let u3 = String.fromCodePoint(e3.codePointAt(l3));
          if (o3) {
            let t4 = u3 === `\\` && e3.startsWith(o3, l3 + 1) ? 1 : 0;
            if (t4 || u3 === o3) {
              let n4 = l3 + t4 + o3.length, r4 = e3.indexOf(o3, n4), a3 = /^(-?\d+)\.\.(-?\d+)$/.exec(e3.slice(n4, r4)), s3 = r4 !== -1 && a3 && (0, i2.numericRange)(a3[1], a3[2]);
              if (s3) {
                c3.push({ t: `ext`, type: `@`, alts: s3 }), l3 = r4 + o3.length;
                continue;
              }
            }
          }
          if (u3 === `\\`) {
            let t4 = e3.codePointAt(l3 + 1), n4 = t4 === void 0 ? u3 : String.fromCodePoint(t4);
            c3.push(s2(n4)), l3 += 1 + n4.length;
          } else {
            if (u3 === `[`) {
              let [n4, i3] = (0, a2.parseClass)(e3, l3, t3, r3);
              if (i3) {
                c3.push({ t: `class`, re: n4 }), l3 += i3;
                continue;
              }
            }
            !n3 && `!?+*@`.includes(u3) && e3[l3 + 1] === `(` ? (c3.push({ t: `open`, type: u3 }), l3 += 2) : (c3.push(!n3 && u3 === `|` ? { t: `bar` } : !n3 && u3 === `)` ? { t: `close` } : u3 === `*` ? { t: `star` } : u3 === `?` ? { t: `any` } : s2(u3)), l3 += u3.length);
          }
        }
        return c3;
      }, m2 = (e3) => {
        let t3 = /* @__PURE__ */ new Map(), n3 = [];
        return e3.forEach((e4, r3) => {
          e4.t === `open` ? n3.push(r3) : e4.t === `close` && n3.length && t3.set(n3.pop(), r3);
        }), t3;
      }, h2 = (e3, t3, n3, r3, i3) => {
        let a3 = [], o3 = [a3];
        for (let c3 = n3; c3 < r3; c3++) {
          let n4 = e3[c3], r4 = t3.get(c3);
          if (n4.t === `open` && r4 !== void 0) {
            let i4 = h2(e3, t3, c3 + 1, r4, false);
            a3.push({ t: `ext`, type: n4.type, alts: i4 }), c3 = r4;
          } else n4.t === `bar` && !i3 ? o3.push(a3 = []) : n4.t === `open` ? a3.push(s2(n4.type), s2(`(`)) : n4.t === `bar` ? a3.push(s2(`|`)) : n4.t === `close` ? a3.push(s2(`)`)) : a3.push(n4);
        }
        return o3;
      }, g2 = (e3, t3) => {
        let n3 = [], r3 = ``, i3 = () => {
          for (let e4 of r3.normalize(t3)) n3.push(s2(e4));
          r3 = ``;
        };
        for (let a3 of e3) a3.t === `lit` ? r3 += a3.ch : (i3(), n3.push(a3.t === `ext` ? { ...a3, alts: a3.alts.map((e4) => g2(e4, t3)) } : a3));
        return i3(), n3;
      }, _2 = (e3, t3) => {
        let n3 = 1, r3 = (e4) => ({ t: `split`, id: n3++, out: e4 }), i3 = (e4, t4) => e4.reduceRight((e5, t5) => a3(t5, e5), t4), a3 = (e4, a4) => {
          switch (e4.t) {
            case `lit`:
              let r4 = t3 ? d2(e4.ch) : void 0;
              return { t: `lit`, id: n3++, ch: e4.ch, re: r4, next: a4 };
            case `any`:
            case `star`:
              return { t: e4.t, id: n3++, next: a4 };
            case `class`:
              return { t: `class`, id: n3++, re: e4.re, next: a4 };
          }
          let s3 = (t4) => e4.alts.map((e5) => i3(e5, t4));
          switch (e4.type) {
            case `@`:
              return r3(s3(a4));
            case `?`:
              return r3([a4, ...s3(a4)]);
            case `!`:
              return { t: `neg`, id: n3++, sub: r3(s3(o2)), next: a4 };
          }
          let c3 = r3([]), l3 = r3(s3(c3));
          return c3.out.push(a4, l3), e4.type === `*` ? c3 : l3;
        };
        return [i3(e3, o2), n3];
      }, v2 = (e3) => {
        let t3 = [], n3 = /* @__PURE__ */ new Set(), r3 = (e4) => e4.t === `match` ? `match` : String(e4.id), i3 = (e4, a3) => {
          if (e4.t === `match` || n3.has(e4)) return;
          n3.add(e4);
          let o3 = (n4) => t3.push(`${a3}${e4.id}: ${n4}`);
          switch (e4.t) {
            case `split`:
              o3(`split -> ${e4.out.map(r3).join(`, `)}`);
              for (let t4 of e4.out) i3(t4, a3);
              return;
            case `neg`:
              return o3(`!(${r3(e4.sub)}) -> ${r3(e4.next)}`), i3(e4.sub, a3 + `  `), i3(e4.next, a3);
            case `lit`:
              o3(`${JSON.stringify(e4.ch)} -> ${r3(e4.next)}`);
              break;
            case `class`:
              o3(`${e4.re} -> ${r3(e4.next)}`);
              break;
            default:
              o3(`${e4.t === `any` ? `?` : `*`} -> ${r3(e4.next)}`);
          }
          i3(e4.next, a3);
        };
        return i3(e3, ``), [`start -> ${r3(e3)}`, ...t3].join(`
`);
      };
      var y2 = class {
        gen;
        threads = [];
        match = false;
        runs = [];
        byNeg = /* @__PURE__ */ new Map();
        ids = [];
        constructor(e3) {
          this.gen = e3;
        }
        get dead() {
          return !this.threads.length && !this.match && !this.runs.length;
        }
      };
      let b2 = 0, x2 = 0, S2 = (e3 = 1) => {
        if ((b2 += e3) > x2) throw RangeError(`pattern is too complex to match`);
      }, C2 = (e3, t3) => {
        if (S2(), e3.ids.length !== t3.ids.length || e3.runs.length !== t3.runs.length) return false;
        for (let n3 = 0; n3 < e3.ids.length; n3++) if (S2(), e3.ids[n3] !== t3.ids[n3]) return false;
        return e3.runs.every((e4) => t3.byNeg.get(e4.neg)?.some((t4) => C2(t4.state, e4.state)));
      }, w2 = (e3) => ({ has: new Float64Array(e3), seen: new Float64Array(e3), gen: 0 });
      var T2 = class {
        dots;
        dotStart;
        #e;
        constructor(e3, t3, n3) {
          this.dots = e3, this.dotStart = t3, this.#e = n3;
        }
        state() {
          return new y2(++this.#e.gen);
        }
        done(e3) {
          return S2(e3.threads.length + 1), e3.ids = e3.threads.map((e4) => e4.id).sort((e4, t3) => e4 - t3), e3.match && e3.ids.unshift(o2.id), e3;
        }
        #t(e3, t3) {
          let { seen: n3 } = this.#e;
          return n3[t3.id] !== e3.gen && (n3[t3.id] = e3.gen, true);
        }
        #n(e3, t3) {
          let { has: n3 } = this.#e;
          return n3[t3.id] !== e3.gen && (n3[t3.id] = e3.gen, e3.threads.push(t3), true);
        }
        restricted(e3, t3) {
          return t3 && (this.dots || this.dotStart && e3 === 0);
        }
        add(e3, t3, n3, r3) {
          switch (S2(), t3.t) {
            case `split`:
              if (!this.#t(e3, t3)) return;
              for (let i4 of t3.out) this.add(e3, i4, n3, r3);
              return;
            case `neg`:
              if (!this.#t(e3, t3)) return;
              let i3 = this.state();
              return this.add(i3, t3.sub, n3, false), this.done(i3), this.addRun(e3, { t: `run`, neg: t3, state: i3 }, n3, r3);
            case `star`:
              if (this.restricted(n3, r3)) return;
              this.#n(e3, t3) && this.add(e3, t3.next, n3, r3);
              return;
            case `match`:
              e3.match = true;
              return;
            default:
              this.#n(e3, t3);
          }
        }
        addRun(e3, t3, n3, r3) {
          let i3 = e3.byNeg.get(t3.neg);
          if (!i3) e3.byNeg.set(t3.neg, [t3]);
          else {
            for (let e4 of i3) if (C2(e4.state, t3.state)) return;
            i3.push(t3);
          }
          e3.runs.push(t3), t3.state.match || this.add(e3, t3.neg.next, n3, r3);
        }
        step(e3, t3, n3, r3) {
          let i3 = this.state();
          for (let a3 of e3.threads) switch (a3.t) {
            case `lit`:
              f2(a3, t3) && this.add(i3, a3.next, n3 + 1, r3);
              break;
            case `any`:
              this.restricted(n3, r3) || this.add(i3, a3.next, n3 + 1, r3);
              break;
            case `class`:
              !this.restricted(n3, r3) && a3.re.test(t3) && this.add(i3, a3.next, n3 + 1, r3);
              break;
            case `star`:
              this.restricted(n3, r3) || this.add(i3, a3, n3 + 1, r3);
          }
          if (!this.restricted(n3, r3)) for (let a3 of e3.runs) {
            if (a3.state.dead) {
              this.addRun(i3, a3, n3 + 1, r3);
              continue;
            }
            let e4 = this.step(a3.state, t3, n3, false);
            this.addRun(i3, { t: `run`, neg: a3.neg, state: e4 }, n3 + 1, r3);
          }
          return this.done(i3);
        }
      };
      let E2 = (e3) => {
        S2(e3.ids.length + 1);
        let t3 = e3.ids.join();
        return e3.runs.length ? `${t3}|${e3.runs.map((e4) => `${e4.neg.id}(${E2(e4.state)})`).sort().join(`|`)}` : t3;
      };
      var D2 = class {
        #e;
        #t = /* @__PURE__ */ new Map();
        #n = 0;
        #r;
        #i;
        #a;
        #o;
        constructor(e3, t3) {
          this.#e = e3, this.#a = new T2(false, false, t3), this.#o = new T2(false, true, t3);
        }
        #s(e3) {
          return { state: e3, match: e3.match, dead: e3.dead, next: /* @__PURE__ */ new Map() };
        }
        #c(e3) {
          this.#n > 262144 && this.#l();
          let t3 = E2(e3), n3 = this.#t.get(t3);
          if (n3) return n3;
          let r3 = this.#s(e3);
          return this.#t.set(t3, r3), this.#n += t3.length + 1, r3;
        }
        #l() {
          this.#t.clear(), this.#n = 0, this.#r = void 0, this.#i = void 0;
        }
        start(e3) {
          if (e3) {
            if (this.#i) return this.#i;
            let e4 = this.#o.state();
            return this.#o.add(e4, this.#e, 0, true), this.#i = this.#s(this.#o.done(e4));
          }
          if (this.#r) return this.#r;
          let t3 = this.#a.state();
          return this.#a.add(t3, this.#e, 0, true), this.#r = this.#c(this.#a.done(t3));
        }
        next(e3, t3) {
          let n3 = t3.charCodeAt(0), r3 = n3 < 128 ? void 0 : e3.next.get(t3);
          if (r3) return r3;
          let i3 = e3 === this.#i ? this.#c(this.#o.step(e3.state, t3, 0, true)) : this.#c(this.#a.step(e3.state, t3, 1, true));
          return n3 < 128 ? (e3.ascii || (e3.ascii = Array(128), this.#n += 128), e3.ascii[n3] = i3) : e3.next.set(t3, i3), this.#n++, i3;
        }
      };
      let O2 = (e3) => {
        let t3 = [];
        for (let n3 = e3; n3.t !== `match`; n3 = n3.next) {
          if (n3.t === `split` || n3.t === `neg`) return;
          t3.push(n3);
        }
        return t3;
      }, k2 = (e3, t3, n3, r3) => {
        let i3 = e3.length - 1;
        for (; i3 >= 0 && e3[i3].t !== `star`; ) i3--;
        let a3 = 0, o3 = n3, s3 = -1, c3 = 0;
        for (; o3 < r3; ) {
          let n4 = e3[a3];
          if (n4?.t === `star`) {
            if (a3 === i3) {
              let t4 = r3 - (e3.length - ++a3);
              if (t4 < o3) return false;
              o3 = t4, s3 = -1;
              continue;
            }
            s3 = a3++, c3 = o3;
            continue;
          }
          let l3 = t3[o3];
          if (n4 && (n4.t === `any` || n4.t === `lit` && f2(n4, l3) || n4.t === `class` && n4.re.test(l3))) a3++, o3++;
          else {
            if (s3 === -1) return false;
            a3 = s3 + 1, o3 = ++c3;
          }
        }
        for (; e3[a3]?.t === `star`; ) a3++;
        return a3 === e3.length;
      }, A2 = (e3) => {
        let t3 = 0, n3 = 0;
        for (let r3 of e3) {
          let [e4, i3] = j2(r3);
          t3 += e4, n3 += i3;
        }
        return [t3, n3];
      }, j2 = (e3) => {
        if (e3.t === `star`) return [0, 1 / 0];
        if (e3.t !== `ext`) return [1, 1];
        if (e3.type === `!`) return [0, 1 / 0];
        let t3 = e3.alts.map(A2), n3 = Math.min(...t3.map((e4) => e4[0])), r3 = Math.max(...t3.map((e4) => e4[1])), i3 = r3 === 0 ? 0 : 1 / 0;
        return e3.type === `@` ? [n3, r3] : e3.type === `?` ? [0, r3] : e3.type === `*` ? [0, i3] : [n3, i3];
      }, M2 = (e3, t3, n3) => {
        for (let r3 = 0; r3 < e3.length; r3++) if (!f2(e3[r3], t3[n3 + r3])) return false;
        return true;
      }, N2 = /[/\ud800-\udfff]/, P2 = /[\ud800-\udfff]/, F2 = (e3) => P2.test(e3) ? [...e3] : e3, I2 = (e3) => {
        if (e3.includes(`/`)) throw Error(`can only match a single path portion, got: ` + e3);
      };
      e2.Matcher = class {
        pattern;
        options;
        #e;
        #t;
        #n;
        #r;
        #i;
        #a = false;
        #o;
        #s;
        #c = false;
        #l = 0;
        #u = 1 / 0;
        #d = [];
        #f = [];
        #p;
        #m;
        #h = false;
        #g;
        #_;
        constructor(e3, t3 = {}) {
          if (e3.includes(`/`)) throw Error(`can only match a single path portion, got pattern: ` + e3);
          this.pattern = e3, this.options = t3;
          let { nocase: n3 = false, noext: r3 = false, normalize: i3 } = t3;
          this.#_ = i3 === true ? `NFC` : i3 || void 0;
          let a3 = /^[?*+@]\(\)$/.test(e3), o3 = p2(e3, n3, r3 || a3, this.#_, t3.rangeMark), [s3] = h2(o3, m2(o3), 0, o3.length, true);
          this.#_ && (s3 = g2(s3, this.#_));
          let [c3, l3] = _2(s3, n3);
          if (this.#e = c3, this.#t = l3, s3.every((e4) => e4.t === `lit`)) this.#i = s3.map((e4) => e4.ch).join(``), this.#a = n3;
          else {
            let e4 = (e5) => e5.t === `lit` ? n3 ? { ch: e5.ch, re: d2(e5.ch) } : { ch: e5.ch } : void 0;
            for (let t5 of s3) {
              let n4 = e4(t5);
              if (!n4) break;
              this.#d.push(n4);
            }
            for (let t5 = s3.length - 1; t5 >= 0; t5--) {
              let n4 = e4(s3[t5]);
              if (!n4) break;
              this.#f.unshift(n4);
            }
            this.#h = !!(this.#d.length || this.#f.length), n3 || (this.#p = this.#d.map((e5) => e5.ch).join(``), this.#m = this.#f.map((e5) => e5.ch).join(``)), this.#s = O2(this.#e)?.slice(this.#d.length, -this.#f.length || void 0), this.#c = !!this.#s?.every((e5) => e5.t === `star` || e5.t === `any`);
            let [t4, r4] = A2(s3);
            this.#l = t4, this.#u = r4;
          }
        }
        test(e3) {
          return this.#_ ? (I2(e3), this.#v(e3.normalize(this.#_))) : N2.test(e3) ? (I2(e3), this.#v(e3, [...e3])) : this.#v(e3, e3);
        }
        testUnchecked(e3) {
          return this.#v(this.#_ ? e3.normalize(this.#_) : e3);
        }
        #v(e3, t3) {
          if (this.#i !== void 0) return this.#a ? (this.#o ??= l2(this.#i)).test(e3) : e3 === this.#i;
          let n3 = this.#l, r3 = this.#u;
          if (t3 === void 0) {
            let i4 = e3.length, a4 = i4 + 1 >> 1;
            if (i4 < n3 || a4 > r3) return false;
            (a4 < n3 || i4 > r3) && (t3 = F2(e3));
          }
          if (t3 !== void 0 && (t3.length < n3 || t3.length > r3)) return false;
          let i3 = this.#d.length;
          if (this.#h) {
            if (this.#p !== void 0 && this.#m !== void 0) {
              if (!e3.startsWith(this.#p) || !e3.endsWith(this.#m)) return false;
            } else {
              t3 ??= F2(e3);
              let n4 = t3.length - this.#f.length;
              if (!M2(this.#d, t3, 0) || !M2(this.#f, t3, n4)) return false;
            }
          }
          let a3 = !this.options.dot && e3.startsWith(`.`);
          if (this.#s) {
            if (e3 === `.` || e3 === `..` || a3 && !i3) return false;
            if (this.#c) return true;
            t3 ??= F2(e3);
            let n4 = t3.length - this.#f.length;
            return k2(this.#s, t3, i3, n4);
          }
          if (t3 ??= F2(e3), b2 = 0, x2 = Math.min(16 * (t3.length + 1) * this.#t, 4194304), e3 === `.` || e3 === `..`) {
            this.#n ??= w2(this.#t);
            let e4 = this.#r ??= new T2(true, false, this.#n), n4 = e4.state();
            e4.add(n4, this.#e, 0, true);
            let r4 = e4.done(n4);
            for (let n5 = 0; n5 < t3.length; n5++) r4 = e4.step(r4, t3[n5], n5, true);
            return r4.match;
          }
          this.#n ??= w2(this.#t);
          let o3 = this.#g ??= new D2(this.#e, this.#n), s3 = o3.start(a3), c3 = t3 === e3;
          for (let n4 = 0; n4 < t3.length; n4++) {
            if (s3.dead) return false;
            let r4 = c3 ? e3.charCodeAt(n4) : t3[n4].charCodeAt(0);
            s3 = s3.ascii?.[r4] ?? o3.next(s3, t3[n4]);
          }
          return s3.match;
        }
        toString() {
          return v2(this.#e);
        }
      };
    }));
    var i = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.assertValidPattern = e2.MAX_PATTERN_LENGTH = void 0, e2.MAX_PATTERN_LENGTH = 65536, e2.assertValidPattern = (t2) => {
        if (typeof t2 != `string`) throw TypeError(`invalid pattern`);
        if (t2.length > e2.MAX_PATTERN_LENGTH) throw TypeError(`pattern is too long`);
      };
    }));
    var a = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.escape = void 0, e2.escape = (e3, { windowsPathsNoEscape: t2 = false, allowWindowsEscape: n2, magicalBraces: r2 = false } = {}) => {
        let i2 = t2 || n2 === false, a2 = r2 ? i2 ? e3.replace(/[?*()[\]{}]/g, `[$&]`) : e3.replace(/[?*()[\]\\{}]/g, `\\$&`) : i2 ? e3.replace(/[?*()[\]]/g, `[$&]`) : e3.replace(/[?*()[\]\\]/g, `\\$&`), o2 = a2.charAt(0);
        return o2 === `#` ? (i2 ? `[#]` : `\\#`) + a2.slice(1) : o2 === `!` ? (i2 ? `@(!)` : `\\!`) + a2.slice(1) : a2;
      };
    }));
    var o = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.unescape = void 0, e2.unescape = (t2, { windowsPathsNoEscape: n2 = false, allowWindowsEscape: r2, magicalBraces: i2 = true } = {}) => {
        let a2 = n2 || r2 === false;
        return a2 && t2.startsWith(`@(!)`) ? `!` + (0, e2.unescape)(t2.slice(4), { windowsPathsNoEscape: a2, magicalBraces: i2 }) : i2 ? a2 ? t2.replace(/\[([^/\\])\]/gu, `$1`) : t2.replace(/\\.|\[([^/\\])\]/gu, (e3, t3) => t3 ?? e3).replace(/\\([^/])/g, `$1`) : a2 ? t2.replace(/\[([^/\\{}])\]/gu, `$1`) : t2.replace(/\\.|\[([^/\\{}])\]/gu, (e3, t3) => t3 ?? e3).replace(/\\([^/{}])/g, `$1`);
      };
    }));
    Object.defineProperty(exports, "__esModule", { value: true }), exports.unescape = exports.escape = exports.Minimatch = exports.match = exports.braceExpand = exports.defaults = exports.filter = exports.GLOBSTAR = exports.sep = exports.minimatch = void 0;
    var s = n();
    var c = r();
    var l = i();
    var u = a();
    var d = o();
    var f = 1e5;
    var p = (e2) => Number.isFinite(e2) ? e2 : void 0;
    var m = `allowWindowsEscape`;
    var h = (e2, t2, n2) => ((0, l.assertValidPattern)(t2), !n2?.nocomment && t2.charAt(0) === `#` ? false : O(t2, n2).match(e2));
    exports.minimatch = h;
    var g = /* @__PURE__ */ new Map();
    var _ = /* @__PURE__ */ new Map();
    var v = 0;
    var y = 0;
    var b = 4096;
    var x = (e2, t2) => {
      let n2 = 0;
      for (let t3 of e2.globSet) if ((n2 += t3.length + 1) > b) return n2;
      let r2 = 0;
      for (let t3 of e2.globParts) {
        for (let e3 of t3) r2 += e3.length + 1;
        if (r2 > b) return r2;
      }
      return t2.length + Math.max(n2, r2);
    };
    var S = (e2) => e2 === void 0 ? 0 : e2 ? 2 : 1;
    var C = new Map(Object.keys({ nobrace: 0, nocomment: 0, nonegate: 0, noglobstar: 0, noext: 0, nonull: 0, partial: 0, dot: 0, nocase: 0, nocaseMagicOnly: 0, magicalBraces: 0, matchBase: 0, flipNegate: 0, preserveMultipleSlashes: 0, windowsNoMagicRoot: 0 }).map((e2, t2) => [e2, 24 * 3 ** t2]));
    var w = (e2) => JSON.stringify(E(e2), (e3, t2) => typeof t2 == `string` ? `s` + t2 : typeof t2 == `number` && !Number.isFinite(t2) ? `n` + t2 : t2);
    var T = (e2) => {
      let t2 = 0, n2 = false;
      for (let r2 in e2) {
        let i2 = e2[r2];
        switch (r2) {
          case `windowsPathsNoEscape`:
            i2 && (n2 = true);
            break;
          case m:
            i2 === false && (n2 = true);
            break;
          case `platform`: {
            let n3 = i2 || k;
            if (n3 === k) break;
            if (n3 === `darwin`) t2 += 3;
            else if (n3 === `win32`) t2 += 6;
            else if (n3 === `linux`) t2 += 9;
            else return w(e2);
            break;
          }
          case `optimizationLevel`:
            if (i2 === void 0) break;
            t2 += i2 >= 2 ? 1 : i2 >= 1 ? 0 : 2;
            break;
          case `braceExpandMax`:
            if ((p(i2) ?? f) !== f) return w(e2);
            break;
          case `maxGlobstarRecursion`:
            if ((p(i2) ?? 200) !== 200) return w(e2);
            break;
          case `normalize`:
            if (i2 !== void 0) return w(e2);
            break;
          default:
            t2 += (C.get(r2) ?? 0) * S(i2);
        }
      }
      return n2 ? t2 + 12 : t2;
    };
    var E = (e2) => {
      let t2 = /* @__PURE__ */ Object.create(null);
      for (let n2 in e2) t2[n2] = e2[n2];
      return t2;
    };
    var D = {};
    var O = (e2, t2) => {
      t2 ||= D;
      let n2 = T(t2), r2 = g.get(n2)?.get(e2);
      if (r2) return r2;
      r2 = _.get(n2)?.get(e2) ?? new $(e2, E(t2));
      let i2 = x(r2, e2);
      if (i2 > b) return r2;
      (v >= 256 || y + i2 > 32768) && (_ = g, g = /* @__PURE__ */ new Map(), v = 0, y = 0);
      let a2 = g.get(n2);
      return a2 || g.set(n2, a2 = /* @__PURE__ */ new Map()), a2.set(e2, r2), v++, y += i2, r2;
    };
    var k = typeof process == `object` && process ? process.env?.__MINIMATCH_TESTING_PLATFORM__ || process.platform : `posix`;
    var A = { win32: { sep: `\\` }, posix: { sep: `/` } };
    exports.sep = k === `win32` ? A.win32.sep : A.posix.sep, exports.minimatch.sep = exports.sep, exports.GLOBSTAR = /* @__PURE__ */ Symbol(`globstar **`), exports.minimatch.GLOBSTAR = exports.GLOBSTAR;
    var j = (e2, t2) => {
      let n2;
      return (r2) => (n2 ??= O(e2, t2)).match(r2);
    };
    exports.filter = j, exports.minimatch.filter = exports.filter;
    var M = (e2, t2 = {}) => {
      let n2 = {};
      for (let r2 of [e2, t2]) for (let e3 in r2) {
        let t3 = r2[e3];
        e3 === `__proto__` ? Object.assign(n2, { [e3]: t3 }) : n2[e3] = t3;
      }
      return n2;
    };
    var N = (e2) => {
      let t2 = true;
      if (e2 && typeof e2 == `object`) for (let n3 in e2) {
        t2 = false;
        break;
      }
      if (t2) return exports.minimatch;
      let n2 = exports.minimatch;
      return Object.assign((t3, r2, i2 = {}) => n2(t3, r2, M(e2, i2)), { Minimatch: class extends n2.Minimatch {
        constructor(t3, n3 = {}) {
          super(t3, M(e2, n3));
        }
        static defaults(t3) {
          return n2.defaults(M(e2, t3)).Minimatch;
        }
      }, unescape: (t3, r2 = {}) => n2.unescape(t3, M(e2, r2)), escape: (t3, r2 = {}) => n2.escape(t3, M(e2, r2)), filter: (t3, r2 = {}) => n2.filter(t3, M(e2, r2)), defaults: (t3) => n2.defaults(M(e2, t3)), braceExpand: (t3, r2 = {}) => n2.braceExpand(t3, M(e2, r2)), match: (t3, r2, i2 = {}) => n2.match(t3, r2, M(e2, i2)), sep: n2.sep, GLOBSTAR: exports.GLOBSTAR });
    };
    exports.defaults = N, exports.minimatch.defaults = exports.defaults;
    var P = (e2, t2 = {}) => {
      if ((0, l.assertValidPattern)(e2), t2.nobrace || !/\{(?:(?!\{).)*\}/s.test(e2)) return [e2];
      let n2 = t2.windowsPathsNoEscape || t2[m] === false ? e2.replace(/\\/g, `\\\\`).replace(/\[([{}])\]/g, `[\\$1]`) : e2.replace(/\\\\/g, `\\\\\\\\`);
      return (0, s.expand)(n2, { max: p(t2.braceExpandMax) });
    };
    exports.braceExpand = P, exports.minimatch.braceExpand = exports.braceExpand;
    var F = /(?<![\\$])\{(-?\d+)\.\.(-?\d+)\}/g;
    var I = (e2, t2) => {
      let n2 = [];
      for (let r2 = 0; r2 < e2.length; r2++) {
        let i2 = e2.charAt(r2);
        if (i2 === `\\`) r2++;
        else if (i2 === t2) {
          if (n2.some((e3) => e3 !== `@` && e3 !== `?`)) return true;
        } else e2.charAt(r2 + 1) === `(` && `!?+*@`.includes(i2) ? (n2.push(i2), r2++) : i2 === `)` && n2.pop();
      }
      return false;
    };
    var L = (e2, t2, n2 = {}) => {
      let r2 = new $(t2, n2);
      return e2 = e2.filter((e3) => r2.match(e3)), r2.options.nonull && !e2.length && e2.push(t2), e2;
    };
    exports.match = L, exports.minimatch.match = exports.match;
    var R = (e2, t2) => {
      let n2 = t2 + 1;
      (e2.charAt(n2) === `!` || e2.charAt(n2) === `^`) && n2++;
      let r2 = false;
      for (; n2 < e2.length; n2++) {
        let t3 = e2.charAt(n2);
        if (t3 === `]` && r2) return n2;
        r2 = true, t3 === `\\` && n2++;
      }
      return -1;
    };
    var z2 = (e2, t2) => {
      if (!t2 && /^[?*+@]\(\)$/.test(e2)) return e2;
      let n2 = ``, r2 = false;
      for (let i2 = 0; i2 < e2.length; i2++) {
        let a2 = e2.charAt(i2);
        if (a2 === `\\`) n2 += e2.charAt(++i2) || a2;
        else if (a2 === `*` || a2 === `?`) return;
        else if (a2 === `[`) {
          let t3 = R(e2, i2);
          if (t3 === -1) {
            n2 += a2;
            continue;
          }
          let o2 = e2.slice(i2 + 1, t3);
          if (o2.startsWith(`\\`) && (o2 = o2.slice(1)), [...o2].length !== 1 || `!^`.includes(e2.charAt(i2 + 1))) return;
          if (o2 === `.`) {
            if (!n2) return;
            r2 = true;
          }
          n2 += o2, i2 = t3;
        } else if (!t2 && `+@!`.includes(a2) && e2.charAt(i2 + 1) === `(` && e2.includes(`)`, i2 + 2)) return;
        else n2 += a2;
      }
      return r2 && U(n2) ? void 0 : n2;
    };
    var B = (e2) => {
      let t2 = 0;
      for (let n2 = 0; n2 < e2.length - 1; n2++) {
        let r2 = e2.charAt(n2);
        r2 === `\\` ? n2++ : `+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(` && (t2++, n2++);
      }
      return t2;
    };
    var ee = (e2) => {
      if (B(e2) > 256) throw TypeError(`pattern has too many extglobs`);
    };
    var te = (e2) => {
      if (/^[?*+@]\(\)$/.test(e2) || e2.includes(`[:`)) return false;
      let t2 = 0;
      for (let n2 = 0; n2 < e2.length; n2++) {
        let r2 = e2.charAt(n2);
        if (r2 === `\\`) {
          if (++n2 === e2.length) return false;
        } else if (r2 === `[`) {
          let t3 = R(e2, n2);
          if (t3 === -1) return false;
          n2 = t3;
        } else if (`+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(`) t2++, n2++;
        else if (r2 === `)`) {
          if (!t2--) return false;
        } else if (r2 === `|` && !t2) return false;
      }
      return !t2;
    };
    var V;
    var H;
    var U = (e2) => e2 === `.` || e2 === `..`;
    var W = (e2, t2) => typeof e2 == `string` ? t2 === e2 : t2 !== `` && e2.testUnchecked(t2) && !U(t2);
    var ne = (e2, t2, n2, r2, i2) => W(e2, t2) ? n2 : r2 !== void 0 && W(e2, r2) ? i2 : -1;
    var re = /^(?:\\\.(?:\\?\.)?|\.\\\.)$/;
    var G = (e2) => typeof e2 == `string` && /^[a-z]:$/i.test(e2);
    var K = (e2) => typeof e2 == `string` && /^unc$/i.test(e2);
    var q = (e2) => {
      if (e2[0] !== `` || e2[1] !== ``) return -1;
      let t2 = e2[2] === `?` ? K(e2[3]) ? 4 : -1 : 2, n2 = e2[t2], r2 = e2[t2 + 1];
      return t2 !== -1 && n2 !== void 0 && n2 !== `` && n2 !== exports.GLOBSTAR && r2 !== void 0 && r2 !== `` && r2 !== exports.GLOBSTAR ? t2 : -1;
    };
    var J = (e2, t2) => !U(e2) && (t2 || !e2.startsWith(`.`));
    var Y = (e2, t2, n2, r2, i2) => {
      for (let a2 = t2; a2 < n2; ) {
        if (e2.charCodeAt(a2) === 46) {
          if (!r2) return true;
          let t4 = e2.charCodeAt(a2 + 1) === 46 ? a2 + 2 : a2 + 1;
          if (t4 >= n2 || X(e2.charCodeAt(t4), i2)) return true;
        }
        let t3 = Z(e2, a2, i2);
        if (t3 === -1) return false;
        for (a2 = t3 + 1; a2 < n2 && X(e2.charCodeAt(a2), i2); ) a2++;
      }
      return false;
    };
    var X = (e2, t2) => t2 === `/` ? e2 === 47 : t2 === `\\` ? e2 === 92 : e2 === 47 || e2 === 92;
    var Z = (e2, t2, n2) => {
      if (n2 !== `both`) return e2.indexOf(n2, t2);
      let r2 = e2.indexOf(`/`, t2), i2 = e2.indexOf(`\\`, t2);
      return r2 === -1 ? i2 : i2 === -1 ? r2 : Math.min(r2, i2);
    };
    var ie = (e2, t2, n2) => n2 === `both` ? Math.max(e2.lastIndexOf(`/`, t2), e2.lastIndexOf(`\\`, t2)) : e2.lastIndexOf(n2, t2);
    var Q = {};
    var $ = class {
      options;
      set;
      pattern;
      windowsPathsNoEscape;
      nonegate;
      negate;
      comment;
      empty;
      preserveMultipleSlashes;
      partial;
      globSet;
      globParts;
      nocase;
      isWindows;
      platform;
      windowsNoMagicRoot;
      maxGlobstarRecursion;
      #e;
      #t;
      #n;
      #r;
      #i = [];
      #a = [];
      #o = [];
      #s = /* @__PURE__ */ new Map();
      #c = false;
      #l;
      #u = /* @__PURE__ */ new WeakMap();
      constructor(e2, t2 = {}) {
        (0, l.assertValidPattern)(e2), t2 ||= {}, this.options = t2, this.maxGlobstarRecursion = p(t2.maxGlobstarRecursion) ?? 200, this.pattern = e2, this.platform = t2.platform || k, this.isWindows = this.platform === `win32`, this.windowsPathsNoEscape = !!t2.windowsPathsNoEscape || t2[m] === false, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, `/`)), this.preserveMultipleSlashes = !!t2.preserveMultipleSlashes, this.negate = false, this.nonegate = !!t2.nonegate, this.comment = false, this.empty = false, this.partial = !!t2.partial, this.nocase = !!this.options.nocase, this.windowsNoMagicRoot = t2.windowsNoMagicRoot === void 0 ? !!(this.isWindows && this.nocase) : t2.windowsNoMagicRoot, this.globSet = [], this.globParts = [], this.set = [], this.#e = !this.preserveMultipleSlashes, this.#n = (t2.optimizationLevel ?? 1) >= 2;
        let n2 = t2.normalize;
        this.#r = n2 === true ? `NFC` : n2 || void 0, this.make();
        let r2 = this.set.map((e3) => this.#f(e3));
        this.#o = this.set.map((e3, t3) => this.#e && e3.length - 1 > r2[t3]), this.#i = this.set.map((e3, t3) => {
          let n3 = this.#o[t3] ? e3.length - 1 : e3.length, i2 = e3.slice(r2[t3] + 1, n3).filter((e4) => typeof e4 == `string` && !!e4);
          return [...new Set(i2)];
        }), this.#t = this.#i.some((e3) => e3.length), this.#a = this.set.map((e3, n3) => {
          let [i2, a2, o2] = e3;
          if (this.#o[n3] && e3.length === 2 && i2 === exports.GLOBSTAR && a2 !== exports.GLOBSTAR) return `tail`;
          if (this.#o[n3] && t2.matchBase && e3.length === 1 && i2 !== exports.GLOBSTAR && i2 !== ``) return `base`;
          if (this.#e && r2[n3] === -1) {
            if (e3.length === 3 && i2 === exports.GLOBSTAR && o2 === exports.GLOBSTAR && a2 !== exports.GLOBSTAR && a2 !== `` && this.maxGlobstarRecursion > 0) return `mid`;
            if (e3.length === 2 && a2 === exports.GLOBSTAR && i2 !== exports.GLOBSTAR && i2 !== ``) return `head`;
          }
        });
      }
      #d(e2) {
        return this.#r ? e2.normalize(this.#r) : e2;
      }
      #f(e2) {
        if (!this.isWindows) return -1;
        if (G(e2[0])) return 0;
        let t2 = e2[0] === `` && e2[1] === `` && e2[2] === `?`;
        if (t2 && G(e2[3])) return 3;
        let n2 = q(e2);
        return n2 === -1 ? t2 ? 2 : -1 : n2 + 1;
      }
      hasMagic() {
        if (this.options.magicalBraces && this.set.length > 1) return true;
        for (let e2 of this.set) for (let t2 of e2) if (typeof t2 != `string`) return true;
        return false;
      }
      make() {
        let e2 = this.pattern, t2 = this.options;
        if (!t2.nocomment && e2.charAt(0) === `#`) {
          this.comment = true;
          return;
        }
        if (!e2) {
          this.empty = true;
          return;
        }
        this.parseNegate(), this.globSet = [...new Set(this.#D())];
        let n2 = this.globSet.map((e3) => this.#k(e3));
        this.globParts = this.preprocess(n2), this.#c = true;
        let r2 = this.globParts.map((e3, t3, n3) => {
          if (this.isWindows && this.windowsNoMagicRoot) {
            let t4 = e3[2] === `?` && K(e3[3]) ? 6 : 4, n4 = e3[0] === `` && e3[1] === `` ? e3.slice(0, t4).map((e4, t5) => t5 === 2 && e4 === `?` ? e4 : this.#O(e4)) : [];
            if (n4.length && !n4.includes(void 0)) return [...n4.map((e4) => this.#d(e4)), ...e3.slice(t4).map((e4) => this.parse(e4))];
            if (G(e3[0])) return [this.#d(e3[0]), ...e3.slice(1).map((e4) => this.parse(e4))];
          }
          return e3.map((e4) => this.parse(e4));
        });
        if (this.set = r2.filter((e3) => e3.indexOf(false) === -1), this.isWindows) for (let e3 = 0; e3 < this.set.length; e3++) {
          let t3 = this.set[e3];
          t3[0] === `` && t3[1] === `` && this.globParts[e3][2] === `?` && (G(t3[3]) || K(this.globParts[e3][3])) && (K(this.globParts[e3][3]) && (t3[3] = `UNC`), t3[2] = `?`);
        }
        t2.noext || this.mergeRows(), this.#c = false, this.set.forEach((e3, t3) => {
          for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === Q && (e3[n3] = this.parse(this.globParts[t3][n3]));
        });
      }
      mergeRows() {
        let e2 = true, t2 = 4 * this.set.length;
        for (; e2 && t2 > 0; ) {
          if (e2 = false, this.set.length < 2) return;
          t2 -= this.set.length;
          let { keys: n2, rekey: r2 } = this.#p(), i2 = Math.max(0, ...this.set.map((e3) => e3.length)), a2 = this.set.length + 1;
          for (let t3 = 0; t3 < i2; t3++) {
            let i3 = /* @__PURE__ */ new Map();
            this.set.forEach((e3, r3) => {
              if (!(e3[t3] instanceof c.Matcher || e3[t3] === Q) || !te(this.globParts[r3][t3])) return;
              let { pre: o3, suf: s2 } = n2[r3], l2 = o3[t3] * a2 + s2[t3 + 1], u2 = i3.get(l2);
              u2 ? u2.push(r3) : i3.set(l2, [r3]);
            });
            let o2 = /* @__PURE__ */ new Set();
            for (let e3 of i3.values()) {
              if (e3.length < 2) continue;
              let [n3, ...i4] = e3, a3 = `@(${e3.map((e4) => this.globParts[e4][t3]).join(`|`)})`;
              if (!(a3.length > l.MAX_PATTERN_LENGTH || B(a3) > 256)) {
                this.globParts[n3][t3] = a3, this.set[n3][t3] = this.parse(a3), r2(n3, t3);
                for (let e4 of i4) o2.add(e4);
              }
            }
            if (o2.size) {
              if (e2 = true, this.set = this.set.filter((e3, t4) => !o2.has(t4)), this.globParts = this.globParts.filter((e3, t4) => !o2.has(t4)), this.set.length < 2) return;
              n2 = n2.filter((e3, t4) => !o2.has(t4));
            }
          }
        }
      }
      #p() {
        let e2 = /* @__PURE__ */ new Map(), t2 = (t3) => {
          let n3 = e2.get(t3);
          return n3 === void 0 && e2.set(t3, n3 = e2.size), n3;
        }, n2 = this.globParts.map((e3) => e3.map(t2)), r2 = e2.size + this.globParts.length, i2 = Math.max(0, ...n2.map((e3) => e3.length)), a2 = n2.map((e3) => ({ pre: [0], suf: Array(e3.length + 1).fill(0) })), o2 = [];
        for (let e3 = 0; e3 < i2; e3++) {
          let t3 = /* @__PURE__ */ new Map();
          o2.push(t3), n2.forEach((n3, i3) => {
            if (e3 >= n3.length) return;
            let { pre: o3 } = a2[i3], s2 = o3[e3] * r2 + n3[e3], c2 = t3.get(s2);
            c2 === void 0 && t3.set(s2, c2 = t3.size + 1), o3.push(c2);
          });
        }
        for (let e3 = i2 - 1; e3 >= 0; e3--) {
          let t3 = /* @__PURE__ */ new Map();
          n2.forEach((n3, i3) => {
            if (e3 >= n3.length) return;
            let { suf: o3 } = a2[i3], s2 = o3[e3 + 1] * r2 + n3[e3], c2 = t3.get(s2);
            c2 === void 0 && t3.set(s2, c2 = t3.size + 1), o3[e3] = c2;
          });
        }
        return { keys: a2, rekey: (e3, n3) => {
          let i3 = this.globParts[e3], { pre: s2 } = a2[e3];
          for (let e4 = n3; e4 < i3.length; e4++) {
            let n4 = o2[e4], a3 = s2[e4] * r2 + t2(i3[e4]), c2 = n4.get(a3);
            c2 === void 0 && n4.set(a3, c2 = n4.size + 1), s2[e4 + 1] = c2;
          }
        } };
      }
      preprocess(e2) {
        if (this.pattern.includes(`\\.`)) for (let t3 of e2) for (let e3 = 0; e3 < t3.length; e3++) re.test(t3[e3]) && (t3[e3] = t3[e3].replaceAll(`\\`, ``));
        if (this.options.noglobstar) for (let t3 of e2) for (let e3 = 0; e3 < t3.length; e3++) t3[e3] === `**` && (t3[e3] = `*`);
        let { optimizationLevel: t2 = 1 } = this.options;
        return t2 >= 2 ? (e2 = this.firstPhasePreProcess(e2), e2 = this.secondPhasePreProcess(e2)) : e2 = t2 >= 1 ? this.levelOneOptimize(e2) : this.adjascentGlobstarOptimize(e2), e2;
      }
      adjascentGlobstarOptimize(e2) {
        return e2.map((e3) => {
          let t2 = -1;
          for (; (t2 = e3.indexOf(`**`, t2 + 1)) !== -1; ) {
            let n2 = t2;
            for (; e3[n2 + 1] === `**`; ) n2++;
            n2 !== t2 && e3.splice(t2, n2 - t2);
          }
          return e3;
        });
      }
      levelOneOptimize(e2) {
        return e2.map((e3) => {
          let t2 = e3.length > 1 && e3[0] === ``, n2 = this.#f(e3) + 1;
          return (e3 = e3.reduce((e4, t3) => {
            let r2 = e4[e4.length - 1];
            return t3 === `**` && r2 === `**` ? e4 : t3 === `..` && e4.length > n2 && r2 && r2 !== `..` && r2 !== `.` && r2 !== `**` ? (e4.pop(), e4) : (e4.push(t3), e4);
          }, [])).length === 0 ? [``] : t2 && e3.length === 1 && e3[0] === `` ? [``, ``] : e3;
        });
      }
      #m(e2) {
        let t2 = !this.isWindows || !e2.includes(`\\`) ? `/` : e2.includes(`/`) ? `both` : `\\`, n2 = this.#e ? 0 : -1, r2 = ``, i2 = 0, a2, o2 = 0, s2 = !!this.options.dot;
        e: for (let c2 = 0; c2 < this.set.length; c2++) {
          let l2 = this.set[c2], u2 = l2[l2.length - 1], d2 = n2 !== -1 && this.#o[c2] && u2 !== exports.GLOBSTAR;
          if (d2 && n2 === 0) {
            let s3 = ie(e2, e2.length, t2);
            if (i2 = s3 + 1, (r2 = e2.slice(i2)) === `` && s3 >= 0) {
              let n3 = s3;
              for (; n3 > 0 && X(e2.charCodeAt(n3 - 1), t2); ) n3--;
              o2 = n3 === 0 ? 0 : ie(e2, n3 - 1, t2) + 1, a2 = e2.slice(o2, n3);
            }
            let c3 = this.#n && (U(r2) || r2 === `` && a2 !== void 0 && U(a2));
            n2 = c3 ? -1 : 1, d2 = !c3;
          }
          let f2 = -1;
          if (d2 && typeof u2 == `string` && (f2 = ne(u2, r2, i2, a2, o2)) === -1) continue;
          if (this.#t) {
            for (let t3 of this.#i[c2]) if (!e2.includes(t3)) continue e;
          }
          if (d2 && typeof u2 == `object` && (f2 = ne(u2, r2, i2, a2, o2)) === -1) continue;
          let p2 = this.#a[c2];
          if (p2 === `base` && d2) return `yes`;
          if (p2 === `tail` && d2) {
            if (this.#n && Y(e2, 0, f2, true, t2)) return `maybe`;
            if (!Y(e2, 0, f2, s2, t2)) return `yes`;
          } else if (p2 === `mid` || p2 === `head`) {
            let n3 = this.#g(e2, l2, p2 === `head`, s2, t2);
            if (n3 !== `no`) return n3;
          } else return `maybe`;
        }
        return `no`;
      }
      #h(e2, t2, n2) {
        let r2 = !!this.options.dot, i2 = e2.length;
        if (n2 === `head`) {
          if (i2 < 2 || !W(t2[0], e2[0])) return false;
          for (let t3 = 1; t3 < i2; t3++) if (!J(e2[t3], r2)) return false;
          return true;
        }
        let a2 = t2[1];
        if (n2 === `tail`) {
          let t3 = i2 - 1;
          if (!W(a2, e2[t3]) && (e2[t3] !== `` || i2 === 1 || !W(a2, e2[--t3]))) return false;
          for (let n3 = 0; n3 < t3; n3++) if (!J(e2[n3], r2)) return false;
          return true;
        }
        for (let t3 = 0; t3 < i2; t3++) {
          if (W(a2, e2[t3]) && t3 + 1 < i2) {
            let n3 = t3 + 1;
            for (; n3 < i2 && J(e2[n3], r2); ) n3++;
            if (n3 === i2) return true;
          }
          if (!J(e2[t3], r2)) return false;
        }
        return false;
      }
      #g(e2, t2, n2, r2, i2) {
        if (this.#n && Y(e2, 0, e2.length, true, i2)) return `maybe`;
        let a2 = t2[+!n2], o2 = 0;
        for (let t3 = Z(e2, o2, i2); t3 !== -1; t3 = Z(e2, o2, i2)) {
          let s2 = t3 + 1;
          for (; s2 < e2.length && X(e2.charCodeAt(s2), i2); ) s2++;
          if ((typeof a2 == `string` ? t3 - o2 === a2.length && e2.startsWith(a2, o2) : W(a2, e2.slice(o2, t3))) && !Y(e2, s2, e2.length, r2, i2)) return `yes`;
          if (n2 || Y(e2, o2, s2, r2, i2)) return `no`;
          o2 = s2;
        }
        return `no`;
      }
      #_(e2) {
        let t2 = V;
        return t2?.f === e2 && t2.isWindows === this.isWindows && t2.preserveMultipleSlashes === this.preserveMultipleSlashes && t2.normalize === this.#r ? t2 : void 0;
      }
      #v(e2) {
        let { isWindows: t2, preserveMultipleSlashes: n2 } = this, r2 = this.#k(t2 ? e2.split(`\\`).join(`/`) : e2), i2 = this.#r;
        return i2 && (r2 = r2.map((e3) => e3.normalize(i2))), V = { f: e2, isWindows: t2, preserveMultipleSlashes: n2, normalize: i2, parts: r2 };
      }
      #y(e2, t2) {
        return this.isWindows && t2 === 2 && e2[t2] === `.` && e2[0] === `` && e2[1] === ``;
      }
      #b(e2) {
        let t2 = [...e2], n2 = false;
        do {
          if (n2 = false, !this.preserveMultipleSlashes) {
            for (let e4 = 1; e4 < t2.length - 1; e4++) {
              let r3 = t2[e4];
              e4 === 1 && r3 === `` && t2[0] === `` || this.#y(t2, e4) || (r3 === `.` || r3 === ``) && (n2 = true, t2.splice(e4, 1), e4--);
            }
            t2[0] === `.` && t2.length === 2 && (t2[1] === `.` || t2[1] === ``) && (n2 = true, t2.pop());
          }
          let e3 = this.#f(t2) + 1, r2 = e3;
          for (; (r2 = t2.indexOf(`..`, r2 + 1)) !== -1; ) {
            let i2 = t2[r2 - 1];
            i2 && i2 !== `.` && i2 !== `..` && (n2 = true, t2.splice(r2 - 1, 2), r2 = Math.max(r2 - 2, e3));
          }
        } while (n2);
        return t2.length === 0 ? [``] : e2.length > 1 && e2[0] === `` && t2.length === 1 && t2[0] === `` ? [``, ``] : t2;
      }
      firstPhasePreProcess(e2) {
        let t2 = p(this.options.braceExpandMax) ?? f, n2 = 0, r2 = false;
        do {
          r2 = false;
          for (let i2 of e2) {
            let a2 = i2.length > 1 && i2[0] === ``, o2 = -1;
            for (; (o2 = i2.indexOf(`**`, o2 + 1)) !== -1; ) {
              let a3 = o2;
              for (; i2[a3 + 1] === `**`; ) a3++;
              a3 > o2 && i2.splice(o2 + 1, a3 - o2);
              let s3 = i2[o2 + 1], c3 = i2[o2 + 2], l2 = i2[o2 + 3];
              if (s3 !== `..` || !c3 || c3 === `.` || c3 === `..` || !l2 || l2 === `.` || l2 === `..`) continue;
              let u2 = i2.length - 1;
              if (e2.length >= t2 || n2 + u2 > 1e6) throw RangeError(`optimizationLevel 2: too many patterns from '**/..'`);
              r2 = true, i2.splice(o2, 1);
              let d2 = i2.slice(0);
              d2[o2] = `**`, n2 += u2, e2.push(d2), o2--;
            }
            if (!this.preserveMultipleSlashes) {
              for (let e3 = 1; e3 < i2.length - 1; e3++) {
                let t3 = i2[e3];
                e3 === 1 && t3 === `` && i2[0] === `` || this.#y(i2, e3) || (t3 === `.` || t3 === ``) && (r2 = true, i2.splice(e3, 1), e3--);
              }
              i2[0] === `.` && i2.length === 2 && (i2[1] === `.` || i2[1] === ``) && (r2 = true, i2.pop());
            }
            let s2 = this.#f(i2) + 1, c2 = s2;
            for (; (c2 = i2.indexOf(`..`, c2 + 1)) !== -1; ) {
              let e3 = i2[c2 - 1];
              if (e3 && e3 !== `.` && e3 !== `..` && e3 !== `**`) {
                r2 = true;
                let e4 = c2 === 1 && i2[c2 + 1] === `**` ? [`.`] : [];
                i2.splice(c2 - 1, 2, ...e4), i2.length === 0 && i2.push(``), c2 = Math.max(c2 - 2, s2);
              }
            }
            a2 && i2.length === 1 && i2[0] === `` && i2.push(``);
          }
        } while (r2);
        return e2;
      }
      secondPhasePreProcess(e2) {
        let t2 = /* @__PURE__ */ new Set(), n2 = e2.filter((e3) => {
          let n3 = e3.join(`/`);
          return !t2.has(n3) && (t2.add(n3), true);
        }), r2 = /* @__PURE__ */ new Map();
        for (let e3 of n2) {
          let t3 = [];
          for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === `*` && t3.push(n3);
          t3.length && r2.set(t3.join(`,`), t3);
        }
        return !r2.size || n2.length * r2.size > 1e5 ? n2 : n2.filter((e3) => {
          for (let n3 of r2.values()) {
            if (n3[n3.length - 1] >= e3.length) continue;
            let r3 = [...e3], i2 = true, a2 = false;
            for (let t3 of n3) {
              let n4 = e3[t3];
              if (n4 !== `*`) {
                if (!this.#x(n4)) {
                  i2 = false;
                  break;
                }
                r3[t3] = `*`, a2 = true;
              }
            }
            if (i2 && a2 && t2.has(r3.join(`/`))) return false;
          }
          return true;
        });
      }
      #x(e2) {
        if (!e2 || e2 === `**`) return false;
        if (!this.#r && !e2.includes(`.`)) return true;
        if (this.#r || /[\\[(]/.test(e2)) {
          let t2 = z2(e2, !!this.options.noext);
          if (t2 === void 0) return false;
          e2 = this.#d(t2);
        }
        return J(e2, !!this.options.dot);
      }
      parseNegate() {
        if (this.nonegate) return;
        let e2 = this.pattern, t2 = false, n2 = 0;
        for (let r2 = 0; r2 < e2.length && e2.charAt(r2) === `!`; r2++) t2 = !t2, n2++;
        n2 && (this.pattern = e2.slice(n2)), this.negate = t2;
      }
      #S(e2, t2, n2, r2) {
        let i2 = 0, a2 = 0, o2 = this.isWindows ? q(t2) : -1, s2 = o2 === -1 ? -1 : q(n2);
        if (s2 !== -1) {
          let e3 = n2[s2], r3 = n2[s2 + 1];
          typeof e3 != `string` || typeof r3 != `string` ? (i2 = o2, a2 = s2) : t2[o2].toLowerCase() === e3.toLowerCase() && t2[o2 + 1].toLowerCase() === r3.toLowerCase() && (i2 = o2 + 2, a2 = s2 + 2);
        } else if (this.isWindows) {
          let t3 = typeof e2[0] == `string` && /^[a-z]:$/i.test(e2[0]), r3 = !t3 && e2[0] === `` && e2[1] === `` && e2[2] === `?` && /^[a-z]:$/i.test(e2[3]), o3 = typeof n2[0] == `string` && /^[a-z]:$/i.test(n2[0]), s3 = !o3 && n2[0] === `` && n2[1] === `` && n2[2] === `?` && typeof n2[3] == `string` && /^[a-z]:$/i.test(n2[3]), c2 = r3 ? 3 : t3 ? 0 : void 0, l2 = s3 ? 3 : o3 ? 0 : void 0;
          if (typeof c2 == `number` && typeof l2 == `number`) {
            let [t4, r4] = [e2[c2], n2[l2]];
            t4.toLowerCase() === r4.toLowerCase() && (a2 = l2 + 1, i2 = c2 + 1);
          }
        }
        return e2 = t2, n2.includes(exports.GLOBSTAR) ? this.#C(e2, n2, r2, i2, a2) : this.#E(e2, n2, r2, i2, a2);
      }
      #C(e2, t2, n2, r2, i2) {
        let { head: a2, body: o2, tail: s2, segments: c2 } = this.#w(t2, n2, i2);
        if (a2.length) {
          let t3 = r2 + a2.length;
          if (!this.#E(e2, a2, n2, r2, 0, t3)) return false;
          r2 += a2.length, i2 += a2.length;
        }
        let l2 = 0;
        if (s2.length) {
          if (s2.length + r2 > e2.length) return false;
          let t3 = e2.length - s2.length;
          if (this.#E(e2, s2, n2, t3, 0)) l2 = s2.length;
          else {
            if (e2[e2.length - 1] !== `` || r2 + s2.length === e2.length || (t3--, !this.#E(e2, s2, n2, t3, 0))) return false;
            l2 = s2.length + 1;
          }
        }
        if (!o2.length) {
          let t3 = !!l2;
          for (let n3 = r2; n3 < e2.length - l2; n3++) {
            let r3 = String(e2[n3]);
            if (t3 = true, r3 === `.` || r3 === `..` || !this.options.dot && r3.startsWith(`.`)) return false;
          }
          return n2 || t3;
        }
        return !!this.#T(e2, c2, e2.length - l2, r2, 0, n2, 0, !!l2, Array(c2.length).fill(-1));
      }
      #w(e2, t2, n2) {
        let r2 = this.#u.get(e2);
        r2 || (r2 = [], this.#u.set(e2, r2));
        let i2 = n2 * 2 + +!!t2, a2 = r2[i2];
        if (a2) return a2;
        let o2 = e2.indexOf(exports.GLOBSTAR, n2), s2 = e2.lastIndexOf(exports.GLOBSTAR), c2 = e2.slice(n2, o2), l2 = e2.slice(o2 + 1, t2 ? void 0 : s2), u2 = t2 ? [] : e2.slice(s2 + 1), d2 = [[[], 0]], f2 = d2[0], p2 = 0, m2 = [0];
        for (let e3 of l2) e3 === exports.GLOBSTAR ? (m2.push(p2), f2 = [[], 0], d2.push(f2)) : (f2[0].push(e3), p2++);
        d2.forEach((e3, t3) => {
          e3[1] = p2 - m2[t3];
        });
        let h2 = { head: c2, body: l2, tail: u2, segments: d2 };
        return r2[i2] = h2, h2;
      }
      #T(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
        let l2 = t2[i2];
        if (!l2) {
          if (a2) return r2 >= n2 || r2 === n2 - 1 && e2[r2] === ``;
          for (let t3 = r2; t3 < n2; t3++) {
            s2 = true;
            let n3 = e2[t3];
            if (n3 === `.` || n3 === `..` || !this.options.dot && n3.startsWith(`.`)) return false;
          }
          return s2;
        }
        let [u2, d2] = l2, f2 = a2 ? n2 : n2 - d2;
        for (; r2 <= f2; ) {
          if (r2 <= c2[i2]) return false;
          if (c2[i2] = r2, this.#E(e2, u2, a2, r2, 0, r2 + u2.length) && o2 < this.maxGlobstarRecursion) {
            let l4 = this.#T(e2, t2, n2, r2 + u2.length, i2 + 1, a2, o2 + 1, s2, c2);
            if (l4 !== false) return l4;
          }
          if (r2 === f2) break;
          let l3 = e2[r2];
          if (l3 === `.` || l3 === `..` || !this.options.dot && l3.startsWith(`.`)) return false;
          r2++;
        }
        return a2 || null;
      }
      #E(e2, t2, n2, r2, i2, a2 = e2.length) {
        let o2, s2, c2, l2;
        for (o2 = r2, s2 = i2, l2 = Math.min(a2, e2.length), c2 = t2.length; o2 < l2 && s2 < c2; o2++, s2++) {
          let n3 = t2[s2], r3 = e2[o2];
          if (n3 === false || n3 === exports.GLOBSTAR || !W(n3, r3)) return false;
        }
        if (o2 === l2 && s2 === c2) return true;
        if (o2 === l2) return n2;
        if (s2 === c2) return o2 === l2 - 1 && e2[o2] === ``;
        throw Error(`wtf?`);
      }
      braceExpand() {
        return (0, exports.braceExpand)(this.pattern, this.options);
      }
      #D() {
        let { pattern: e2 } = this;
        if (this.options.nobrace) return this.braceExpand();
        let t2 = 57344;
        for (; e2.includes(String.fromCharCode(t2)); ) if (++t2 > 63743) return this.braceExpand();
        let n2 = String.fromCharCode(t2), r2 = false, i2 = e2.replace(F, (e3, t3, i3) => {
          let a3 = Number(t3), o2 = Number(i3);
          return !Number.isSafeInteger(a3) || !Number.isSafeInteger(o2) || Math.abs(a3 - o2) + 1 < 100 ? e3 : (r2 = true, `${n2}${t3}..${i3}${n2}`);
        });
        if (!r2) return this.braceExpand();
        let a2 = (0, exports.braceExpand)(i2, this.options);
        for (let e3 of a2) for (let t3 of e3.split(`/`)) {
          let e4 = t3.indexOf(`[`);
          if (e4 !== -1 && e4 < t3.lastIndexOf(n2) || !this.options.noext && I(t3, n2)) return this.braceExpand();
        }
        return this.#l = n2, a2;
      }
      #O(e2) {
        let t2 = this.#l;
        return t2 && e2.includes(t2) ? void 0 : z2(e2, !!this.options.noext);
      }
      parse(e2) {
        (0, l.assertValidPattern)(e2);
        let t2 = this.options;
        if (e2 === `**`) return exports.GLOBSTAR;
        if (e2 === ``) return ``;
        let { nocase: n2, nocaseMagicOnly: r2, noext: i2 = false, dot: a2, normalize: o2 } = t2, s2 = this.#O(e2);
        if (s2 !== void 0) {
          let e3 = this.#d(s2);
          if (!n2 || r2 || e3.toUpperCase() === e3.toLowerCase()) return e3;
        }
        if (this.#c) return Q;
        let u2 = this.#s.get(e2);
        return u2 || (i2 || ee(e2), u2 = new c.Matcher(e2, { nocase: n2, noext: i2, dot: a2, normalize: o2, ...this.#l && { rangeMark: this.#l } }), this.#s.set(e2, u2)), u2;
      }
      #k(e2) {
        return this.preserveMultipleSlashes ? e2.split(`/`) : this.isWindows && /^\/\/[^/]+/.test(e2) ? [``, ...e2.split(/\/+/)] : e2.split(/\/+/);
      }
      match(e2, t2 = this.partial) {
        if (this.comment) return false;
        if (this.empty) return e2 === ``;
        if (e2 === `/` && t2) return true;
        let n2 = this.options, r2 = this.#_(e2);
        if (!r2) {
          if (!t2 && !this.#r && (this.#e || this.#t) && H !== e2) {
            H = e2;
            let t3 = this.#m(e2);
            if (t3 === `no`) return !n2.flipNegate && this.negate;
            if (t3 === `yes`) return n2.flipNegate ? true : !this.negate;
          }
          r2 = this.#v(e2);
        }
        let i2 = r2.parts, a2 = this.#n ? r2.resolved ??= this.#b(i2) : i2, o2 = this.set, s2 = i2[i2.length - 1];
        if (!s2) for (let e3 = i2.length - 2; !s2 && e3 >= 0; e3--) s2 = i2[e3];
        for (let e3 = 0; e3 < o2.length; e3++) {
          let r3 = o2[e3], c2 = t2 ? void 0 : this.#a[e3];
          if (!t2 && r3.length === 1 && r3[0] === `` ? a2.length === 1 && a2[0] === `` : c2 === `base` ? W(r3[0], s2) : c2 ? this.#h(a2, r3, c2) : n2.matchBase && r3.length === 1 ? this.#S([s2], [s2], r3, t2) : this.#S(i2, a2, r3, t2)) return n2.flipNegate ? true : !this.negate;
        }
        return !n2.flipNegate && this.negate;
      }
      static defaults(e2) {
        return exports.minimatch.defaults(e2).Minimatch;
      }
    };
    exports.Minimatch = $;
    var ae = a();
    Object.defineProperty(exports, "escape", { enumerable: true, get: function() {
      return ae.escape;
    } });
    var oe = o();
    Object.defineProperty(exports, "unescape", { enumerable: true, get: function() {
      return oe.unescape;
    } }), exports.minimatch.Minimatch = $, exports.minimatch.escape = u.escape, exports.minimatch.unescape = d.unescape;
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/role.js
var require_role = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/role.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SuccinctRoles = exports.DelegatedRole = exports.Role = exports.TOP_LEVEL_ROLE_NAMES = void 0;
    var crypto_1 = __importDefault(__require("crypto"));
    var minimatch_1 = require_index_min();
    var util_1 = __importDefault(__require("util"));
    var error_1 = require_error();
    var utils_1 = require_utils();
    exports.TOP_LEVEL_ROLE_NAMES = [
      "root",
      "targets",
      "snapshot",
      "timestamp"
    ];
    var Role = class _Role {
      keyIDs;
      threshold;
      unrecognizedFields;
      constructor(options) {
        const { keyIDs, threshold, unrecognizedFields } = options;
        if (hasDuplicates(keyIDs)) {
          throw new error_1.ValueError("duplicate key IDs found");
        }
        if (threshold < 1) {
          throw new error_1.ValueError("threshold must be at least 1");
        }
        this.keyIDs = keyIDs;
        this.threshold = threshold;
        this.unrecognizedFields = unrecognizedFields || {};
      }
      equals(other) {
        if (!(other instanceof _Role)) {
          return false;
        }
        return this.threshold === other.threshold && util_1.default.isDeepStrictEqual(this.keyIDs, other.keyIDs) && util_1.default.isDeepStrictEqual(this.unrecognizedFields, other.unrecognizedFields);
      }
      toJSON() {
        return {
          keyids: this.keyIDs,
          threshold: this.threshold,
          ...this.unrecognizedFields
        };
      }
      static fromJSON(data) {
        const { keyids, threshold, ...rest } = data;
        if (!utils_1.guard.isStringArray(keyids)) {
          throw new TypeError("keyids must be an array");
        }
        if (typeof threshold !== "number") {
          throw new TypeError("threshold must be a number");
        }
        return new _Role({
          keyIDs: keyids,
          threshold,
          unrecognizedFields: rest
        });
      }
    };
    exports.Role = Role;
    function hasDuplicates(array2) {
      return new Set(array2).size !== array2.length;
    }
    var DelegatedRole = class _DelegatedRole extends Role {
      name;
      terminating;
      paths;
      pathHashPrefixes;
      constructor(opts) {
        super(opts);
        const { name, terminating, paths, pathHashPrefixes } = opts;
        this.name = name;
        this.terminating = terminating;
        if (opts.paths && opts.pathHashPrefixes) {
          throw new error_1.ValueError("paths and pathHashPrefixes are mutually exclusive");
        }
        this.paths = paths;
        this.pathHashPrefixes = pathHashPrefixes;
      }
      equals(other) {
        if (!(other instanceof _DelegatedRole)) {
          return false;
        }
        return super.equals(other) && this.name === other.name && this.terminating === other.terminating && util_1.default.isDeepStrictEqual(this.paths, other.paths) && util_1.default.isDeepStrictEqual(this.pathHashPrefixes, other.pathHashPrefixes);
      }
      isDelegatedPath(targetFilepath) {
        if (this.paths) {
          return this.paths.some((pathPattern) => isTargetInPathPattern(targetFilepath, pathPattern));
        }
        if (this.pathHashPrefixes) {
          const hasher = crypto_1.default.createHash("sha256");
          const pathHash = hasher.update(targetFilepath).digest("hex");
          return this.pathHashPrefixes.some((pathHashPrefix) => pathHash.startsWith(pathHashPrefix));
        }
        return false;
      }
      toJSON() {
        const json2 = {
          ...super.toJSON(),
          name: this.name,
          terminating: this.terminating
        };
        if (this.paths) {
          json2.paths = this.paths;
        }
        if (this.pathHashPrefixes) {
          json2.path_hash_prefixes = this.pathHashPrefixes;
        }
        return json2;
      }
      static fromJSON(data) {
        const { keyids, threshold, name, terminating, paths, path_hash_prefixes, ...rest } = data;
        if (!utils_1.guard.isStringArray(keyids)) {
          throw new TypeError("keyids must be an array of strings");
        }
        if (typeof threshold !== "number") {
          throw new TypeError("threshold must be a number");
        }
        if (typeof name !== "string") {
          throw new TypeError("name must be a string");
        }
        if (typeof terminating !== "boolean") {
          throw new TypeError("terminating must be a boolean");
        }
        if (utils_1.guard.isDefined(paths) && !utils_1.guard.isStringArray(paths)) {
          throw new TypeError("paths must be an array of strings");
        }
        if (utils_1.guard.isDefined(path_hash_prefixes) && !utils_1.guard.isStringArray(path_hash_prefixes)) {
          throw new TypeError("path_hash_prefixes must be an array of strings");
        }
        return new _DelegatedRole({
          keyIDs: keyids,
          threshold,
          name,
          terminating,
          paths,
          pathHashPrefixes: path_hash_prefixes,
          unrecognizedFields: rest
        });
      }
    };
    exports.DelegatedRole = DelegatedRole;
    var zip = (a, b) => a.map((k, i) => [k, b[i]]);
    function isTargetInPathPattern(target, pattern) {
      const targetParts = target.split("/");
      const patternParts = pattern.split("/");
      if (patternParts.length != targetParts.length) {
        return false;
      }
      return zip(targetParts, patternParts).every(([targetPart, patternPart]) => (0, minimatch_1.minimatch)(targetPart, patternPart));
    }
    var SuccinctRoles = class _SuccinctRoles extends Role {
      bitLength;
      namePrefix;
      numberOfBins;
      suffixLen;
      constructor(opts) {
        super(opts);
        const { bitLength, namePrefix } = opts;
        if (bitLength <= 0 || bitLength > 32) {
          throw new error_1.ValueError("bitLength must be between 1 and 32");
        }
        this.bitLength = bitLength;
        this.namePrefix = namePrefix;
        this.numberOfBins = Math.pow(2, bitLength);
        this.suffixLen = (this.numberOfBins - 1).toString(16).length;
      }
      equals(other) {
        if (!(other instanceof _SuccinctRoles)) {
          return false;
        }
        return super.equals(other) && this.bitLength === other.bitLength && this.namePrefix === other.namePrefix;
      }
      /***
       * Calculates the name of the delegated role responsible for 'target_filepath'.
       *
       * The target at path ''target_filepath' is assigned to a bin by casting
       * the left-most 'bit_length' of bits of the file path hash digest to
       * int, using it as bin index between 0 and '2**bit_length - 1'.
       *
       * Args:
       *  target_filepath: URL path to a target file, relative to a base
       *  targets URL.
       */
      getRoleForTarget(targetFilepath) {
        const hasher = crypto_1.default.createHash("sha256");
        const hasherBuffer = hasher.update(targetFilepath).digest();
        const hashBytes = hasherBuffer.subarray(0, 4);
        const shiftValue = 32 - this.bitLength;
        const binNumber = hashBytes.readUInt32BE() >>> shiftValue;
        const suffix = binNumber.toString(16).padStart(this.suffixLen, "0");
        return `${this.namePrefix}-${suffix}`;
      }
      *getRoles() {
        for (let i = 0; i < this.numberOfBins; i++) {
          const suffix = i.toString(16).padStart(this.suffixLen, "0");
          yield `${this.namePrefix}-${suffix}`;
        }
      }
      /***
       * Determines whether the given ``role_name`` is in one of
       * the delegated roles that ``SuccinctRoles`` represents.
       *
       * Args:
       *  role_name: The name of the role to check against.
       */
      isDelegatedRole(roleName) {
        const desiredPrefix = this.namePrefix + "-";
        if (!roleName.startsWith(desiredPrefix)) {
          return false;
        }
        const suffix = roleName.slice(desiredPrefix.length, roleName.length);
        if (suffix.length != this.suffixLen) {
          return false;
        }
        if (!suffix.match(/^[0-9a-fA-F]+$/)) {
          return false;
        }
        const num = parseInt(suffix, 16);
        return 0 <= num && num < this.numberOfBins;
      }
      toJSON() {
        const json2 = {
          ...super.toJSON(),
          bit_length: this.bitLength,
          name_prefix: this.namePrefix
        };
        return json2;
      }
      static fromJSON(data) {
        const { keyids, threshold, bit_length, name_prefix, ...rest } = data;
        if (!utils_1.guard.isStringArray(keyids)) {
          throw new TypeError("keyids must be an array of strings");
        }
        if (typeof threshold !== "number") {
          throw new TypeError("threshold must be a number");
        }
        if (typeof bit_length !== "number") {
          throw new TypeError("bit_length must be a number");
        }
        if (typeof name_prefix !== "string") {
          throw new TypeError("name_prefix must be a string");
        }
        return new _SuccinctRoles({
          keyIDs: keyids,
          threshold,
          bitLength: bit_length,
          namePrefix: name_prefix,
          unrecognizedFields: rest
        });
      }
    };
    exports.SuccinctRoles = SuccinctRoles;
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/root.js
var require_root = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/root.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Root = void 0;
    var util_1 = __importDefault(__require("util"));
    var base_1 = require_base();
    var error_1 = require_error();
    var key_1 = require_key2();
    var role_1 = require_role();
    var utils_1 = require_utils();
    var Root = class _Root extends base_1.Signed {
      type = base_1.MetadataKind.Root;
      keys;
      roles;
      consistentSnapshot;
      constructor(options) {
        super(options);
        this.keys = options.keys || {};
        this.consistentSnapshot = options.consistentSnapshot ?? true;
        if (!options.roles) {
          this.roles = role_1.TOP_LEVEL_ROLE_NAMES.reduce((acc, role) => ({
            ...acc,
            [role]: new role_1.Role({ keyIDs: [], threshold: 1 })
          }), {});
        } else {
          const roleNames = new Set(Object.keys(options.roles));
          if (!role_1.TOP_LEVEL_ROLE_NAMES.every((role) => roleNames.has(role))) {
            throw new error_1.ValueError("missing top-level role");
          }
          this.roles = options.roles;
        }
      }
      addKey(key, role) {
        if (!this.roles[role]) {
          throw new error_1.ValueError(`role ${role} does not exist`);
        }
        if (!this.roles[role].keyIDs.includes(key.keyID)) {
          this.roles[role].keyIDs.push(key.keyID);
        }
        this.keys[key.keyID] = key;
      }
      equals(other) {
        if (!(other instanceof _Root)) {
          return false;
        }
        return super.equals(other) && this.consistentSnapshot === other.consistentSnapshot && util_1.default.isDeepStrictEqual(this.keys, other.keys) && util_1.default.isDeepStrictEqual(this.roles, other.roles);
      }
      toJSON() {
        return {
          _type: this.type,
          spec_version: this.specVersion,
          version: this.version,
          expires: this.expires,
          keys: keysToJSON(this.keys),
          roles: rolesToJSON(this.roles),
          consistent_snapshot: this.consistentSnapshot,
          ...this.unrecognizedFields
        };
      }
      static fromJSON(data) {
        const { unrecognizedFields, ...commonFields } = base_1.Signed.commonFieldsFromJSON(data);
        const { keys, roles, consistent_snapshot, ...rest } = unrecognizedFields;
        if (typeof consistent_snapshot !== "boolean") {
          throw new TypeError("consistent_snapshot must be a boolean");
        }
        return new _Root({
          ...commonFields,
          keys: keysFromJSON(keys),
          roles: rolesFromJSON(roles),
          consistentSnapshot: consistent_snapshot,
          unrecognizedFields: rest
        });
      }
    };
    exports.Root = Root;
    function keysToJSON(keys) {
      return Object.entries(keys).reduce((acc, [keyID, key]) => ({ ...acc, [keyID]: key.toJSON() }), {});
    }
    function rolesToJSON(roles) {
      return Object.entries(roles).reduce((acc, [roleName, role]) => ({ ...acc, [roleName]: role.toJSON() }), {});
    }
    function keysFromJSON(data) {
      let keys;
      if (utils_1.guard.isDefined(data)) {
        if (!utils_1.guard.isObjectRecord(data)) {
          throw new TypeError("keys must be an object");
        }
        keys = Object.entries(data).reduce((acc, [keyID, keyData]) => ({
          ...acc,
          [keyID]: key_1.Key.fromJSON(keyID, keyData)
        }), {});
      }
      return keys;
    }
    function rolesFromJSON(data) {
      let roles;
      if (utils_1.guard.isDefined(data)) {
        if (!utils_1.guard.isObjectRecord(data)) {
          throw new TypeError("roles must be an object");
        }
        roles = Object.entries(data).reduce((acc, [roleName, roleData]) => ({
          ...acc,
          [roleName]: role_1.Role.fromJSON(roleData)
        }), {});
      }
      return roles;
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/signature.js
var require_signature = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/signature.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Signature = void 0;
    var Signature = class _Signature {
      keyID;
      sig;
      constructor(options) {
        const { keyID, sig } = options;
        this.keyID = keyID;
        this.sig = sig;
      }
      toJSON() {
        return {
          keyid: this.keyID,
          sig: this.sig
        };
      }
      static fromJSON(data) {
        const { keyid, sig } = data;
        if (typeof keyid !== "string") {
          throw new TypeError("keyid must be a string");
        }
        if (typeof sig !== "string") {
          throw new TypeError("sig must be a string");
        }
        return new _Signature({
          keyID: keyid,
          sig
        });
      }
    };
    exports.Signature = Signature;
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/snapshot.js
var require_snapshot = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/snapshot.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Snapshot = void 0;
    var util_1 = __importDefault(__require("util"));
    var base_1 = require_base();
    var file_1 = require_file();
    var utils_1 = require_utils();
    var Snapshot = class _Snapshot extends base_1.Signed {
      type = base_1.MetadataKind.Snapshot;
      meta;
      constructor(opts) {
        super(opts);
        this.meta = opts.meta || { "targets.json": new file_1.MetaFile({ version: 1 }) };
      }
      equals(other) {
        if (!(other instanceof _Snapshot)) {
          return false;
        }
        return super.equals(other) && util_1.default.isDeepStrictEqual(this.meta, other.meta);
      }
      toJSON() {
        return {
          _type: this.type,
          meta: metaToJSON(this.meta),
          spec_version: this.specVersion,
          version: this.version,
          expires: this.expires,
          ...this.unrecognizedFields
        };
      }
      static fromJSON(data) {
        const { unrecognizedFields, ...commonFields } = base_1.Signed.commonFieldsFromJSON(data);
        const { meta: meta3, ...rest } = unrecognizedFields;
        return new _Snapshot({
          ...commonFields,
          meta: metaFromJSON(meta3),
          unrecognizedFields: rest
        });
      }
    };
    exports.Snapshot = Snapshot;
    function metaToJSON(meta3) {
      return Object.entries(meta3).reduce((acc, [path, metadata]) => ({
        ...acc,
        [path]: metadata.toJSON()
      }), {});
    }
    function metaFromJSON(data) {
      let meta3;
      if (utils_1.guard.isDefined(data)) {
        if (!utils_1.guard.isObjectRecord(data)) {
          throw new TypeError("meta field is malformed");
        } else {
          meta3 = Object.entries(data).reduce((acc, [path, metadata]) => ({
            ...acc,
            [path]: file_1.MetaFile.fromJSON(metadata)
          }), {});
        }
      }
      return meta3;
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/delegations.js
var require_delegations = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/delegations.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Delegations = void 0;
    var util_1 = __importDefault(__require("util"));
    var error_1 = require_error();
    var key_1 = require_key2();
    var role_1 = require_role();
    var utils_1 = require_utils();
    var Delegations = class _Delegations {
      keys;
      roles;
      unrecognizedFields;
      succinctRoles;
      constructor(options) {
        this.keys = options.keys;
        this.unrecognizedFields = options.unrecognizedFields || {};
        if (options.roles) {
          if (Object.keys(options.roles).some((roleName) => role_1.TOP_LEVEL_ROLE_NAMES.includes(roleName))) {
            throw new error_1.ValueError("Delegated role name conflicts with top-level role name");
          }
        }
        this.succinctRoles = options.succinctRoles;
        this.roles = options.roles;
      }
      equals(other) {
        if (!(other instanceof _Delegations)) {
          return false;
        }
        return util_1.default.isDeepStrictEqual(this.keys, other.keys) && util_1.default.isDeepStrictEqual(this.roles, other.roles) && util_1.default.isDeepStrictEqual(this.unrecognizedFields, other.unrecognizedFields) && util_1.default.isDeepStrictEqual(this.succinctRoles, other.succinctRoles);
      }
      *rolesForTarget(targetPath) {
        if (this.roles) {
          for (const role of Object.values(this.roles)) {
            if (role.isDelegatedPath(targetPath)) {
              yield { role: role.name, terminating: role.terminating };
            }
          }
        } else if (this.succinctRoles) {
          yield {
            role: this.succinctRoles.getRoleForTarget(targetPath),
            terminating: true
          };
        }
      }
      toJSON() {
        const json2 = {
          keys: keysToJSON(this.keys),
          ...this.unrecognizedFields
        };
        if (this.roles) {
          json2.roles = rolesToJSON(this.roles);
        } else if (this.succinctRoles) {
          json2.succinct_roles = this.succinctRoles.toJSON();
        }
        return json2;
      }
      static fromJSON(data) {
        const { keys, roles, succinct_roles, ...unrecognizedFields } = data;
        let succinctRoles;
        if (utils_1.guard.isObject(succinct_roles)) {
          succinctRoles = role_1.SuccinctRoles.fromJSON(succinct_roles);
        }
        return new _Delegations({
          keys: keysFromJSON(keys),
          roles: rolesFromJSON(roles),
          unrecognizedFields,
          succinctRoles
        });
      }
    };
    exports.Delegations = Delegations;
    function keysToJSON(keys) {
      return Object.entries(keys).reduce((acc, [keyId, key]) => ({
        ...acc,
        [keyId]: key.toJSON()
      }), {});
    }
    function rolesToJSON(roles) {
      return Object.values(roles).map((role) => role.toJSON());
    }
    function keysFromJSON(data) {
      if (!utils_1.guard.isObjectRecord(data)) {
        throw new TypeError("keys is malformed");
      }
      return Object.entries(data).reduce((acc, [keyID, keyData]) => ({
        ...acc,
        [keyID]: key_1.Key.fromJSON(keyID, keyData)
      }), {});
    }
    function rolesFromJSON(data) {
      let roleMap;
      if (utils_1.guard.isDefined(data)) {
        if (!utils_1.guard.isObjectArray(data)) {
          throw new TypeError("roles is malformed");
        }
        roleMap = data.reduce((acc, role) => {
          const delegatedRole = role_1.DelegatedRole.fromJSON(role);
          if (Object.hasOwn(acc, delegatedRole.name)) {
            throw new error_1.ValueError(`duplicate delegated role: ${delegatedRole.name}`);
          }
          return {
            ...acc,
            [delegatedRole.name]: delegatedRole
          };
        }, {});
      }
      return roleMap;
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/targets.js
var require_targets = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/targets.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Targets = void 0;
    var util_1 = __importDefault(__require("util"));
    var base_1 = require_base();
    var delegations_1 = require_delegations();
    var file_1 = require_file();
    var utils_1 = require_utils();
    var Targets = class _Targets extends base_1.Signed {
      type = base_1.MetadataKind.Targets;
      targets;
      delegations;
      constructor(options) {
        super(options);
        this.targets = options.targets || {};
        this.delegations = options.delegations;
      }
      addTarget(target) {
        this.targets[target.path] = target;
      }
      equals(other) {
        if (!(other instanceof _Targets)) {
          return false;
        }
        return super.equals(other) && util_1.default.isDeepStrictEqual(this.targets, other.targets) && util_1.default.isDeepStrictEqual(this.delegations, other.delegations);
      }
      toJSON() {
        const json2 = {
          _type: this.type,
          spec_version: this.specVersion,
          version: this.version,
          expires: this.expires,
          targets: targetsToJSON(this.targets),
          ...this.unrecognizedFields
        };
        if (this.delegations) {
          json2.delegations = this.delegations.toJSON();
        }
        return json2;
      }
      static fromJSON(data) {
        const { unrecognizedFields, ...commonFields } = base_1.Signed.commonFieldsFromJSON(data);
        const { targets, delegations, ...rest } = unrecognizedFields;
        return new _Targets({
          ...commonFields,
          targets: targetsFromJSON(targets),
          delegations: delegationsFromJSON(delegations),
          unrecognizedFields: rest
        });
      }
    };
    exports.Targets = Targets;
    function targetsToJSON(targets) {
      return Object.entries(targets).reduce((acc, [path, target]) => ({
        ...acc,
        [path]: target.toJSON()
      }), {});
    }
    function targetsFromJSON(data) {
      let targets;
      if (utils_1.guard.isDefined(data)) {
        if (!utils_1.guard.isObjectRecord(data)) {
          throw new TypeError("targets must be an object");
        } else {
          targets = Object.entries(data).reduce((acc, [path, target]) => ({
            ...acc,
            [path]: file_1.TargetFile.fromJSON(path, target)
          }), {});
        }
      }
      return targets;
    }
    function delegationsFromJSON(data) {
      let delegations;
      if (utils_1.guard.isDefined(data)) {
        if (!utils_1.guard.isObject(data)) {
          throw new TypeError("delegations must be an object");
        } else {
          delegations = delegations_1.Delegations.fromJSON(data);
        }
      }
      return delegations;
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/timestamp.js
var require_timestamp = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/timestamp.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Timestamp = void 0;
    var base_1 = require_base();
    var file_1 = require_file();
    var utils_1 = require_utils();
    var Timestamp = class _Timestamp extends base_1.Signed {
      type = base_1.MetadataKind.Timestamp;
      snapshotMeta;
      constructor(options) {
        super(options);
        this.snapshotMeta = options.snapshotMeta || new file_1.MetaFile({ version: 1 });
      }
      equals(other) {
        if (!(other instanceof _Timestamp)) {
          return false;
        }
        return super.equals(other) && this.snapshotMeta.equals(other.snapshotMeta);
      }
      toJSON() {
        return {
          _type: this.type,
          spec_version: this.specVersion,
          version: this.version,
          expires: this.expires,
          meta: { "snapshot.json": this.snapshotMeta.toJSON() },
          ...this.unrecognizedFields
        };
      }
      static fromJSON(data) {
        const { unrecognizedFields, ...commonFields } = base_1.Signed.commonFieldsFromJSON(data);
        const { meta: meta3, ...rest } = unrecognizedFields;
        return new _Timestamp({
          ...commonFields,
          snapshotMeta: snapshotMetaFromJSON(meta3),
          unrecognizedFields: rest
        });
      }
    };
    exports.Timestamp = Timestamp;
    function snapshotMetaFromJSON(data) {
      let snapshotMeta;
      if (utils_1.guard.isDefined(data)) {
        const snapshotData = data["snapshot.json"];
        if (!utils_1.guard.isDefined(snapshotData) || !utils_1.guard.isObject(snapshotData)) {
          throw new TypeError("missing snapshot.json in meta");
        } else {
          snapshotMeta = file_1.MetaFile.fromJSON(snapshotData);
        }
      }
      return snapshotMeta;
    }
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/metadata.js
var require_metadata = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/metadata.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Metadata = void 0;
    var canonical_json_1 = require_lib();
    var util_1 = __importDefault(__require("util"));
    var base_1 = require_base();
    var error_1 = require_error();
    var root_1 = require_root();
    var signature_1 = require_signature();
    var snapshot_1 = require_snapshot();
    var targets_1 = require_targets();
    var timestamp_1 = require_timestamp();
    var utils_1 = require_utils();
    var Metadata = class _Metadata {
      signed;
      signatures;
      unrecognizedFields;
      constructor(signed, signatures, unrecognizedFields) {
        this.signed = signed;
        this.signatures = signatures || {};
        this.unrecognizedFields = unrecognizedFields || {};
      }
      sign(signer, append = true) {
        const bytes = Buffer.from((0, canonical_json_1.canonicalize)(this.signed.toJSON()));
        const signature = signer(bytes);
        if (!append) {
          this.signatures = {};
        }
        this.signatures[signature.keyID] = signature;
      }
      verifyDelegate(delegatedRole, delegatedMetadata) {
        let role;
        let keys = {};
        switch (this.signed.type) {
          case base_1.MetadataKind.Root:
            keys = this.signed.keys;
            role = this.signed.roles[delegatedRole];
            break;
          case base_1.MetadataKind.Targets:
            if (!this.signed.delegations) {
              throw new error_1.ValueError(`No delegations found for ${delegatedRole}`);
            }
            keys = this.signed.delegations.keys;
            if (this.signed.delegations.roles) {
              role = this.signed.delegations.roles[delegatedRole];
            } else if (this.signed.delegations.succinctRoles) {
              if (this.signed.delegations.succinctRoles.isDelegatedRole(delegatedRole)) {
                role = this.signed.delegations.succinctRoles;
              }
            }
            break;
          default:
            throw new TypeError("invalid metadata type");
        }
        if (!role) {
          throw new error_1.ValueError(`no delegation found for ${delegatedRole}`);
        }
        const signingKeys = /* @__PURE__ */ new Set();
        role.keyIDs.forEach((keyID) => {
          const key = keys[keyID];
          if (!key) {
            return;
          }
          try {
            key.verifySignature(delegatedMetadata);
            signingKeys.add(key.keyID);
          } catch (error2) {
          }
        });
        if (signingKeys.size < role.threshold) {
          throw new error_1.UnsignedMetadataError(`${delegatedRole} was signed by ${signingKeys.size}/${role.threshold} keys`);
        }
      }
      equals(other) {
        if (!(other instanceof _Metadata)) {
          return false;
        }
        return (
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          this.signed.equals(other.signed) && util_1.default.isDeepStrictEqual(this.signatures, other.signatures) && util_1.default.isDeepStrictEqual(this.unrecognizedFields, other.unrecognizedFields)
        );
      }
      toJSON() {
        const signatures = Object.values(this.signatures).map((signature) => {
          return signature.toJSON();
        });
        return {
          signatures,
          signed: this.signed.toJSON(),
          ...this.unrecognizedFields
        };
      }
      static fromJSON(type, data) {
        const { signed, signatures, ...rest } = data;
        if (!utils_1.guard.isDefined(signed) || !utils_1.guard.isObject(signed)) {
          throw new TypeError("signed is not defined");
        }
        if (type !== signed._type) {
          throw new error_1.ValueError(`expected '${type}', got ${signed["_type"]}`);
        }
        if (!utils_1.guard.isObjectArray(signatures)) {
          throw new TypeError("signatures is not an array");
        }
        let signedObj;
        switch (type) {
          case base_1.MetadataKind.Root:
            signedObj = root_1.Root.fromJSON(signed);
            break;
          case base_1.MetadataKind.Timestamp:
            signedObj = timestamp_1.Timestamp.fromJSON(signed);
            break;
          case base_1.MetadataKind.Snapshot:
            signedObj = snapshot_1.Snapshot.fromJSON(signed);
            break;
          case base_1.MetadataKind.Targets:
            signedObj = targets_1.Targets.fromJSON(signed);
            break;
          default:
            throw new TypeError("invalid metadata type");
        }
        const sigMap = {};
        signatures.forEach((sigData) => {
          const sig = signature_1.Signature.fromJSON(sigData);
          if (sigMap[sig.keyID]) {
            throw new error_1.ValueError(`multiple signatures found for keyid: ${sig.keyID}`);
          }
          sigMap[sig.keyID] = sig;
        });
        return new _Metadata(signedObj, sigMap, rest);
      }
    };
    exports.Metadata = Metadata;
  }
});

// ../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/index.js
var require_dist = __commonJS({
  "../../node_modules/.pnpm/@tufjs+models@5.0.3/node_modules/@tufjs/models/dist/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Timestamp = exports.Targets = exports.Snapshot = exports.Signature = exports.Root = exports.Metadata = exports.Key = exports.TargetFile = exports.MetaFile = exports.ValueError = exports.MetadataKind = void 0;
    var base_1 = require_base();
    Object.defineProperty(exports, "MetadataKind", { enumerable: true, get: function() {
      return base_1.MetadataKind;
    } });
    var error_1 = require_error();
    Object.defineProperty(exports, "ValueError", { enumerable: true, get: function() {
      return error_1.ValueError;
    } });
    var file_1 = require_file();
    Object.defineProperty(exports, "MetaFile", { enumerable: true, get: function() {
      return file_1.MetaFile;
    } });
    Object.defineProperty(exports, "TargetFile", { enumerable: true, get: function() {
      return file_1.TargetFile;
    } });
    var key_1 = require_key2();
    Object.defineProperty(exports, "Key", { enumerable: true, get: function() {
      return key_1.Key;
    } });
    var metadata_1 = require_metadata();
    Object.defineProperty(exports, "Metadata", { enumerable: true, get: function() {
      return metadata_1.Metadata;
    } });
    var root_1 = require_root();
    Object.defineProperty(exports, "Root", { enumerable: true, get: function() {
      return root_1.Root;
    } });
    var signature_1 = require_signature();
    Object.defineProperty(exports, "Signature", { enumerable: true, get: function() {
      return signature_1.Signature;
    } });
    var snapshot_1 = require_snapshot();
    Object.defineProperty(exports, "Snapshot", { enumerable: true, get: function() {
      return snapshot_1.Snapshot;
    } });
    var targets_1 = require_targets();
    Object.defineProperty(exports, "Targets", { enumerable: true, get: function() {
      return targets_1.Targets;
    } });
    var timestamp_1 = require_timestamp();
    Object.defineProperty(exports, "Timestamp", { enumerable: true, get: function() {
      return timestamp_1.Timestamp;
    } });
  }
});

// ../../node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js
var require_ms = __commonJS({
  "../../node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js"(exports, module) {
    "use strict";
    var s = 1e3;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse4(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error(
        "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
      );
    };
    function parse4(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        str
      );
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return void 0;
      }
    }
    function fmtShort(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return Math.round(ms / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms / s) + "s";
      }
      return ms + "ms";
    }
    function fmtLong(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return plural2(ms, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural2(ms, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural2(ms, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural2(ms, msAbs, s, "second");
      }
      return ms + " ms";
    }
    function plural2(ms, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
    }
  }
});

// ../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/common.js
var require_common = __commonJS({
  "../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/common.js"(exports, module) {
    "use strict";
    function setup(env) {
      createDebug.debug = createDebug;
      createDebug.default = createDebug;
      createDebug.coerce = coerce;
      createDebug.disable = disable;
      createDebug.enable = enable;
      createDebug.enabled = enabled;
      createDebug.humanize = require_ms();
      createDebug.destroy = destroy;
      Object.keys(env).forEach((key) => {
        createDebug[key] = env[key];
      });
      createDebug.names = [];
      createDebug.skips = [];
      createDebug.formatters = {};
      function selectColor(namespace) {
        let hash2 = 0;
        for (let i = 0; i < namespace.length; i++) {
          hash2 = (hash2 << 5) - hash2 + namespace.charCodeAt(i);
          hash2 |= 0;
        }
        return createDebug.colors[Math.abs(hash2) % createDebug.colors.length];
      }
      createDebug.selectColor = selectColor;
      function createDebug(namespace) {
        let prevTime;
        let enableOverride = null;
        let namespacesCache;
        let enabledCache;
        function debug(...args) {
          if (!debug.enabled) {
            return;
          }
          const self = debug;
          const curr = Number(/* @__PURE__ */ new Date());
          const ms = curr - (prevTime || curr);
          self.diff = ms;
          self.prev = prevTime;
          self.curr = curr;
          prevTime = curr;
          args[0] = createDebug.coerce(args[0]);
          if (typeof args[0] !== "string") {
            args.unshift("%O");
          }
          let index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format) => {
            if (match === "%%") {
              return "%";
            }
            index++;
            const formatter = createDebug.formatters[format];
            if (typeof formatter === "function") {
              const val = args[index];
              match = formatter.call(self, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          createDebug.formatArgs.call(self, args);
          const logFn = self.log || createDebug.log;
          logFn.apply(self, args);
        }
        debug.namespace = namespace;
        debug.useColors = createDebug.useColors();
        debug.color = createDebug.selectColor(namespace);
        debug.extend = extend3;
        debug.destroy = createDebug.destroy;
        Object.defineProperty(debug, "enabled", {
          enumerable: true,
          configurable: false,
          get: () => {
            if (enableOverride !== null) {
              return enableOverride;
            }
            if (namespacesCache !== createDebug.namespaces) {
              namespacesCache = createDebug.namespaces;
              enabledCache = createDebug.enabled(namespace);
            }
            return enabledCache;
          },
          set: (v) => {
            enableOverride = v;
          }
        });
        if (typeof createDebug.init === "function") {
          createDebug.init(debug);
        }
        return debug;
      }
      function extend3(namespace, delimiter) {
        const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
        newDebug.log = this.log;
        return newDebug;
      }
      function enable(namespaces) {
        createDebug.save(namespaces);
        createDebug.namespaces = namespaces;
        createDebug.names = [];
        createDebug.skips = [];
        const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (const ns of split) {
          if (ns[0] === "-") {
            createDebug.skips.push(ns.slice(1));
          } else {
            createDebug.names.push(ns);
          }
        }
      }
      function matchesTemplate(search, template) {
        let searchIndex = 0;
        let templateIndex = 0;
        let starIndex = -1;
        let matchIndex = 0;
        while (searchIndex < search.length) {
          if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
            if (template[templateIndex] === "*") {
              starIndex = templateIndex;
              matchIndex = searchIndex;
              templateIndex++;
            } else {
              searchIndex++;
              templateIndex++;
            }
          } else if (starIndex !== -1) {
            templateIndex = starIndex + 1;
            matchIndex++;
            searchIndex = matchIndex;
          } else {
            return false;
          }
        }
        while (templateIndex < template.length && template[templateIndex] === "*") {
          templateIndex++;
        }
        return templateIndex === template.length;
      }
      function disable() {
        const namespaces = [
          ...createDebug.names,
          ...createDebug.skips.map((namespace) => "-" + namespace)
        ].join(",");
        createDebug.enable("");
        return namespaces;
      }
      function enabled(name) {
        for (const skip of createDebug.skips) {
          if (matchesTemplate(name, skip)) {
            return false;
          }
        }
        for (const ns of createDebug.names) {
          if (matchesTemplate(name, ns)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) {
          return val.stack || val.message;
        }
        return val;
      }
      function destroy() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      createDebug.enable(createDebug.load());
      return createDebug;
    }
    module.exports = setup;
  }
});

// ../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/browser.js
var require_browser = __commonJS({
  "../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/browser.js"(exports, module) {
    "use strict";
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.storage = localstorage();
    exports.destroy = /* @__PURE__ */ (() => {
      let warned = false;
      return () => {
        if (!warned) {
          warned = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    exports.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function useColors() {
      if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let m;
      return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function formatArgs(args) {
      args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      const c = "color: " + this.color;
      args.splice(1, 0, c, "color: inherit");
      let index = 0;
      let lastC = 0;
      args[0].replace(/%[a-zA-Z%]/g, (match) => {
        if (match === "%%") {
          return;
        }
        index++;
        if (match === "%c") {
          lastC = index;
        }
      });
      args.splice(lastC, 0, c);
    }
    exports.log = console.debug || console.log || (() => {
    });
    function save(namespaces) {
      try {
        if (namespaces) {
          exports.storage.setItem("debug", namespaces);
        } else {
          exports.storage.removeItem("debug");
        }
      } catch (error2) {
      }
    }
    function load() {
      let r;
      try {
        r = exports.storage.getItem("debug") || exports.storage.getItem("DEBUG");
      } catch (error2) {
      }
      if (!r && typeof process !== "undefined" && "env" in process) {
        r = process.env.DEBUG;
      }
      return r;
    }
    function localstorage() {
      try {
        return localStorage;
      } catch (error2) {
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.j = function(v) {
      try {
        return JSON.stringify(v);
      } catch (error2) {
        return "[UnexpectedJSONParseError]: " + error2.message;
      }
    };
  }
});

// ../../node_modules/.pnpm/has-flag@4.0.0/node_modules/has-flag/index.js
var require_has_flag = __commonJS({
  "../../node_modules/.pnpm/has-flag@4.0.0/node_modules/has-flag/index.js"(exports, module) {
    "use strict";
    module.exports = (flag2, argv = process.argv) => {
      const prefix = flag2.startsWith("-") ? "" : flag2.length === 1 ? "-" : "--";
      const position = argv.indexOf(prefix + flag2);
      const terminatorPosition = argv.indexOf("--");
      return position !== -1 && (terminatorPosition === -1 || position < terminatorPosition);
    };
  }
});

// ../../node_modules/.pnpm/supports-color@7.2.0/node_modules/supports-color/index.js
var require_supports_color = __commonJS({
  "../../node_modules/.pnpm/supports-color@7.2.0/node_modules/supports-color/index.js"(exports, module) {
    "use strict";
    var os = __require("os");
    var tty = __require("tty");
    var hasFlag = require_has_flag();
    var { env } = process;
    var forceColor;
    if (hasFlag("no-color") || hasFlag("no-colors") || hasFlag("color=false") || hasFlag("color=never")) {
      forceColor = 0;
    } else if (hasFlag("color") || hasFlag("colors") || hasFlag("color=true") || hasFlag("color=always")) {
      forceColor = 1;
    }
    if ("FORCE_COLOR" in env) {
      if (env.FORCE_COLOR === "true") {
        forceColor = 1;
      } else if (env.FORCE_COLOR === "false") {
        forceColor = 0;
      } else {
        forceColor = env.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(env.FORCE_COLOR, 10), 3);
      }
    }
    function translateLevel(level) {
      if (level === 0) {
        return false;
      }
      return {
        level,
        hasBasic: true,
        has256: level >= 2,
        has16m: level >= 3
      };
    }
    function supportsColor(haveStream, streamIsTTY) {
      if (forceColor === 0) {
        return 0;
      }
      if (hasFlag("color=16m") || hasFlag("color=full") || hasFlag("color=truecolor")) {
        return 3;
      }
      if (hasFlag("color=256")) {
        return 2;
      }
      if (haveStream && !streamIsTTY && forceColor === void 0) {
        return 0;
      }
      const min = forceColor || 0;
      if (env.TERM === "dumb") {
        return min;
      }
      if (process.platform === "win32") {
        const osRelease = os.release().split(".");
        if (Number(osRelease[0]) >= 10 && Number(osRelease[2]) >= 10586) {
          return Number(osRelease[2]) >= 14931 ? 3 : 2;
        }
        return 1;
      }
      if ("CI" in env) {
        if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((sign) => sign in env) || env.CI_NAME === "codeship") {
          return 1;
        }
        return min;
      }
      if ("TEAMCITY_VERSION" in env) {
        return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(env.TEAMCITY_VERSION) ? 1 : 0;
      }
      if (env.COLORTERM === "truecolor") {
        return 3;
      }
      if ("TERM_PROGRAM" in env) {
        const version2 = parseInt((env.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
        switch (env.TERM_PROGRAM) {
          case "iTerm.app":
            return version2 >= 3 ? 3 : 2;
          case "Apple_Terminal":
            return 2;
        }
      }
      if (/-256(color)?$/i.test(env.TERM)) {
        return 2;
      }
      if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(env.TERM)) {
        return 1;
      }
      if ("COLORTERM" in env) {
        return 1;
      }
      return min;
    }
    function getSupportLevel(stream) {
      const level = supportsColor(stream, stream && stream.isTTY);
      return translateLevel(level);
    }
    module.exports = {
      supportsColor: getSupportLevel,
      stdout: translateLevel(supportsColor(true, tty.isatty(1))),
      stderr: translateLevel(supportsColor(true, tty.isatty(2)))
    };
  }
});

// ../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/node.js
var require_node = __commonJS({
  "../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/node.js"(exports, module) {
    "use strict";
    var tty = __require("tty");
    var util = __require("util");
    exports.init = init;
    exports.log = log;
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.destroy = util.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    );
    exports.colors = [6, 2, 3, 4, 5, 1];
    try {
      const supportsColor = require_supports_color();
      if (supportsColor && (supportsColor.stderr || supportsColor).level >= 2) {
        exports.colors = [
          20,
          21,
          26,
          27,
          32,
          33,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          56,
          57,
          62,
          63,
          68,
          69,
          74,
          75,
          76,
          77,
          78,
          79,
          80,
          81,
          92,
          93,
          98,
          99,
          112,
          113,
          128,
          129,
          134,
          135,
          148,
          149,
          160,
          161,
          162,
          163,
          164,
          165,
          166,
          167,
          168,
          169,
          170,
          171,
          172,
          173,
          178,
          179,
          184,
          185,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          214,
          215,
          220,
          221
        ];
      }
    } catch (error2) {
    }
    exports.inspectOpts = Object.keys(process.env).filter((key) => {
      return /^debug_/i.test(key);
    }).reduce((obj, key) => {
      const prop = key.substring(6).toLowerCase().replace(/_([a-z])/g, (_, k) => {
        return k.toUpperCase();
      });
      let val = process.env[key];
      if (/^(yes|on|true|enabled)$/i.test(val)) {
        val = true;
      } else if (/^(no|off|false|disabled)$/i.test(val)) {
        val = false;
      } else if (val === "null") {
        val = null;
      } else {
        val = Number(val);
      }
      obj[prop] = val;
      return obj;
    }, {});
    function useColors() {
      return "colors" in exports.inspectOpts ? Boolean(exports.inspectOpts.colors) : tty.isatty(process.stderr.fd);
    }
    function formatArgs(args) {
      const { namespace: name, useColors: useColors2 } = this;
      if (useColors2) {
        const c = this.color;
        const colorCode = "\x1B[3" + (c < 8 ? c : "8;5;" + c);
        const prefix = `  ${colorCode};1m${name} \x1B[0m`;
        args[0] = prefix + args[0].split("\n").join("\n" + prefix);
        args.push(colorCode + "m+" + module.exports.humanize(this.diff) + "\x1B[0m");
      } else {
        args[0] = getDate() + name + " " + args[0];
      }
    }
    function getDate() {
      if (exports.inspectOpts.hideDate) {
        return "";
      }
      return (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function log(...args) {
      return process.stderr.write(util.formatWithOptions(exports.inspectOpts, ...args) + "\n");
    }
    function save(namespaces) {
      if (namespaces) {
        process.env.DEBUG = namespaces;
      } else {
        delete process.env.DEBUG;
      }
    }
    function load() {
      return process.env.DEBUG;
    }
    function init(debug) {
      debug.inspectOpts = {};
      const keys = Object.keys(exports.inspectOpts);
      for (let i = 0; i < keys.length; i++) {
        debug.inspectOpts[keys[i]] = exports.inspectOpts[keys[i]];
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.o = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts).split("\n").map((str) => str.trim()).join(" ");
    };
    formatters.O = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts);
    };
  }
});

// ../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/index.js
var require_src = __commonJS({
  "../../node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/index.js"(exports, module) {
    "use strict";
    if (typeof process === "undefined" || process.type === "renderer" || process.browser === true || process.__nwjs) {
      module.exports = require_browser();
    } else {
      module.exports = require_node();
    }
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/error.js
var require_error2 = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/error.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DownloadHTTPError = exports.DownloadLengthMismatchError = exports.DownloadError = exports.ExpiredMetadataError = exports.EqualVersionError = exports.BadVersionError = exports.RepositoryError = exports.PersistError = exports.RuntimeError = exports.ValueError = void 0;
    var ValueError = class extends Error {
    };
    exports.ValueError = ValueError;
    var RuntimeError = class extends Error {
    };
    exports.RuntimeError = RuntimeError;
    var PersistError = class extends Error {
    };
    exports.PersistError = PersistError;
    var RepositoryError = class extends Error {
    };
    exports.RepositoryError = RepositoryError;
    var BadVersionError = class extends RepositoryError {
    };
    exports.BadVersionError = BadVersionError;
    var EqualVersionError = class extends BadVersionError {
    };
    exports.EqualVersionError = EqualVersionError;
    var ExpiredMetadataError = class extends RepositoryError {
    };
    exports.ExpiredMetadataError = ExpiredMetadataError;
    var DownloadError = class extends Error {
    };
    exports.DownloadError = DownloadError;
    var DownloadLengthMismatchError = class extends DownloadError {
    };
    exports.DownloadLengthMismatchError = DownloadLengthMismatchError;
    var DownloadHTTPError = class extends DownloadError {
      statusCode;
      constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
      }
    };
    exports.DownloadHTTPError = DownloadHTTPError;
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/utils/tmpfile.js
var require_tmpfile = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/utils/tmpfile.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.tempFile = tempFile;
    var promises_1 = __require("fs/promises");
    var os_1 = __importDefault(__require("os"));
    var path_1 = __importDefault(__require("path"));
    async function tempFile() {
      const tmpDir = await (0, promises_1.realpath)(os_1.default.tmpdir());
      const dir = await (0, promises_1.mkdtemp)(tmpDir + path_1.default.sep);
      const file2 = path_1.default.join(dir, "tempfile");
      try {
        await (await (0, promises_1.open)(file2, "a")).close();
      } catch (error2) {
        await (0, promises_1.rm)(dir, { force: true, recursive: true, maxRetries: 3 });
        throw error2;
      }
      return {
        path: file2,
        async [Symbol.asyncDispose]() {
          await (0, promises_1.rm)(dir, { force: true, recursive: true, maxRetries: 3 });
        }
      };
    }
  }
});

// ../../node_modules/.pnpm/@gar+promise-retry@1.0.3/node_modules/@gar/promise-retry/lib/retry.js
var require_retry = __commonJS({
  "../../node_modules/.pnpm/@gar+promise-retry@1.0.3/node_modules/@gar/promise-retry/lib/retry.js"(exports, module) {
    "use strict";
    var RetryOperation = class {
      #attempts = 1;
      #cachedTimeouts = null;
      #errors = [];
      #fn = null;
      #maxRetryTime;
      #operationStart = null;
      #originalTimeouts;
      #timeouts;
      #timer = null;
      #unref;
      constructor(timeouts, options = {}) {
        this.#originalTimeouts = [...timeouts];
        this.#timeouts = [...timeouts];
        this.#unref = options.unref;
        this.#maxRetryTime = options.maxRetryTime || Infinity;
        if (options.forever) {
          this.#cachedTimeouts = [...this.#timeouts];
        }
      }
      get timeouts() {
        return [...this.#timeouts];
      }
      get errors() {
        return [...this.#errors];
      }
      get attempts() {
        return this.#attempts;
      }
      get mainError() {
        let mainError = null;
        if (this.#errors.length) {
          let mainErrorCount = 0;
          const counts = {};
          for (let i = 0; i < this.#errors.length; i++) {
            const error2 = this.#errors[i];
            const { message } = error2;
            if (!counts[message]) {
              counts[message] = 0;
            }
            counts[message]++;
            if (counts[message] >= mainErrorCount) {
              mainError = error2;
              mainErrorCount = counts[message];
            }
          }
        }
        return mainError;
      }
      reset() {
        this.#attempts = 1;
        this.#timeouts = [...this.#originalTimeouts];
      }
      stop() {
        if (this.#timer) {
          clearTimeout(this.#timer);
        }
        this.#timeouts = [];
        this.#cachedTimeouts = null;
      }
      retry(err) {
        this.#errors.push(err);
        if ((/* @__PURE__ */ new Date()).getTime() - this.#operationStart >= this.#maxRetryTime) {
          this.#errors.unshift(new Error("RetryOperation timeout occurred"));
          return false;
        }
        let timeout = this.#timeouts.shift();
        if (timeout === void 0) {
          if (this.#cachedTimeouts) {
            this.#errors.pop();
            timeout = this.#cachedTimeouts.at(-1);
          } else {
            return false;
          }
        }
        this.#timer = setTimeout(() => {
          this.#attempts++;
          this.#fn(this.#attempts);
        }, timeout);
        if (this.#unref) {
          this.#timer.unref();
        }
        return true;
      }
      attempt(fn) {
        this.#fn = fn;
        this.#operationStart = (/* @__PURE__ */ new Date()).getTime();
        this.#fn(this.#attempts);
      }
    };
    module.exports = { RetryOperation };
  }
});

// ../../node_modules/.pnpm/@gar+promise-retry@1.0.3/node_modules/@gar/promise-retry/lib/index.js
var require_lib2 = __commonJS({
  "../../node_modules/.pnpm/@gar+promise-retry@1.0.3/node_modules/@gar/promise-retry/lib/index.js"(exports, module) {
    "use strict";
    var { RetryOperation } = require_retry();
    var createTimeout = (attempt, opts) => Math.min(Math.round((1 + (opts.randomize ? Math.random() : 0)) * Math.max(opts.minTimeout, 1) * Math.pow(opts.factor, attempt)), opts.maxTimeout);
    var isRetryError = (err) => err?.code === "EPROMISERETRY" && Object.hasOwn(err, "retried");
    var promiseRetry = async (fn, options = {}) => {
      let timeouts = [];
      if (options instanceof Array) {
        timeouts = [...options];
      } else {
        if (options.retries === Infinity) {
          options.forever = true;
          delete options.retries;
        }
        const opts = {
          retries: 10,
          factor: 2,
          minTimeout: 1 * 1e3,
          maxTimeout: Infinity,
          randomize: false,
          ...options
        };
        if (opts.minTimeout > opts.maxTimeout) {
          throw new Error("minTimeout is greater than maxTimeout");
        }
        if (opts.retries) {
          for (let i = 0; i < opts.retries; i++) {
            timeouts.push(createTimeout(i, opts));
          }
          timeouts.sort((a, b) => a - b);
        } else if (options.forever) {
          timeouts.push(createTimeout(0, opts));
        }
      }
      const operation = new RetryOperation(timeouts, {
        forever: options.forever,
        unref: options.unref,
        maxRetryTime: options.maxRetryTime
      });
      return new Promise(function(resolve2, reject) {
        operation.attempt(async (number4) => {
          try {
            const result = await fn((err) => {
              throw Object.assign(new Error("Retrying"), { code: "EPROMISERETRY", retried: err });
            }, number4, operation);
            return resolve2(result);
          } catch (err) {
            if (!isRetryError(err)) {
              return reject(err);
            }
            if (!operation.retry(err.retried || new Error())) {
              return reject(err.retried);
            }
          }
        });
      });
    };
    module.exports = { promiseRetry };
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/fetcher.js
var require_fetcher = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/fetcher.js"(exports) {
    "use strict";
    var __addDisposableResource = exports && exports.__addDisposableResource || function(env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose = value[Symbol.asyncDispose];
        }
        if (dispose === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose = value[Symbol.dispose];
          if (async) inner = dispose;
        }
        if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose = function() {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({ value, dispose, async });
      } else if (async) {
        env.stack.push({ async: true });
      }
      return value;
    };
    var __disposeResources = exports && exports.__disposeResources || /* @__PURE__ */ (function(SuppressedError2) {
      return function(env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r, s = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) {
                  fail2(e);
                  return next();
                });
              } else s |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function(error2, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error2, e.suppressed = suppressed, e;
    });
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DefaultFetcher = exports.BaseFetcher = void 0;
    var debug_1 = __importDefault(require_src());
    var fs_1 = __importDefault(__require("fs"));
    var error_1 = require_error2();
    var tmpfile_1 = require_tmpfile();
    var promise_retry_1 = require_lib2();
    var log = (0, debug_1.default)("tuf:fetch");
    var USER_AGENT_HEADER = "User-Agent";
    var BaseFetcher = class {
      // Download file from given URL. The file is downloaded to a temporary
      // location and then passed to the given handler. The handler is responsible
      // for moving the file to its final location. The temporary file is deleted
      // after the handler returns.
      async downloadFile(url2, maxLength, handler) {
        const env_1 = { stack: [], error: void 0, hasError: false };
        try {
          const temporaryFile = __addDisposableResource(env_1, await (0, tmpfile_1.tempFile)(), true);
          const reader = await this.fetch(url2);
          {
            const env_2 = { stack: [], error: void 0, hasError: false };
            try {
              const fileStream = __addDisposableResource(env_2, createFileWriteStream(temporaryFile.path), true);
              let numberOfBytesReceived = 0;
              const streamReader = reader.getReader();
              try {
                while (true) {
                  const { done, value: chunk } = await streamReader.read();
                  if (done) {
                    break;
                  }
                  numberOfBytesReceived += chunk.length;
                  if (numberOfBytesReceived > maxLength) {
                    throw new error_1.DownloadLengthMismatchError("Max length reached");
                  }
                  await fileStream.write(Buffer.from(chunk));
                }
              } finally {
                streamReader.releaseLock();
              }
            } catch (e_1) {
              env_2.error = e_1;
              env_2.hasError = true;
            } finally {
              const result_1 = __disposeResources(env_2);
              if (result_1)
                await result_1;
            }
          }
          const result = await handler(temporaryFile.path);
          return result;
        } catch (e_2) {
          env_1.error = e_2;
          env_1.hasError = true;
        } finally {
          const result_2 = __disposeResources(env_1);
          if (result_2)
            await result_2;
        }
      }
      // Download bytes from given URL.
      async downloadBytes(url2, maxLength) {
        return this.downloadFile(url2, maxLength, async (file2) => {
          const stream = fs_1.default.createReadStream(file2);
          const chunks = [];
          for await (const chunk of stream) {
            chunks.push(chunk);
          }
          return Buffer.concat(chunks);
        });
      }
    };
    exports.BaseFetcher = BaseFetcher;
    var DefaultFetcher = class extends BaseFetcher {
      userAgent;
      timeout;
      retry;
      constructor(options = {}) {
        super();
        this.userAgent = options.userAgent;
        this.timeout = options.timeout;
        if (options.retry === true) {
          this.retry = { forever: true };
        } else if (options.retry === false || options.retry === void 0) {
          this.retry = void 0;
        } else if (typeof options.retry === "number") {
          if (options.retry < 0) {
            throw new Error("Retry count must be non-negative number");
          }
          this.retry = { retries: options.retry };
        } else {
          this.retry = options.retry;
        }
      }
      async fetch(url2) {
        const shouldRetry = this.retry !== void 0;
        return (0, promise_retry_1.promiseRetry)(async (retry, number4) => {
          log("GET %s (attempt %d)", url2, number4);
          let response;
          try {
            response = await fetch(url2, {
              headers: {
                [USER_AGENT_HEADER]: this.userAgent || ""
              },
              signal: this.timeout ? AbortSignal.timeout(this.timeout) : void 0
            });
          } catch (error2) {
            const err = error2 instanceof Error ? error2 : new Error(String(error2));
            if (shouldRetry) {
              return retry(err);
            }
            throw err;
          }
          if (!response.ok || !response.body) {
            const err = new error_1.DownloadHTTPError("Failed to download", response.status);
            if (shouldRetry && response.status >= 500 && response.status < 600) {
              return retry(err);
            }
            throw err;
          }
          return response.body;
        }, this.retry);
      }
    };
    exports.DefaultFetcher = DefaultFetcher;
    var createFileWriteStream = (file2) => {
      const stream = fs_1.default.createWriteStream(file2);
      return {
        write(buffer) {
          return new Promise((resolve2, reject) => {
            stream.write(buffer, (error2) => {
              if (error2) {
                reject(error2);
                return;
              }
              resolve2();
            });
          });
        },
        async [Symbol.asyncDispose]() {
          await new Promise((resolve2, reject) => {
            stream.close((error2) => {
              if (error2) {
                reject(error2);
                return;
              }
              resolve2();
            });
          });
        }
      };
    };
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/package.json
var require_package = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/package.json"(exports, module) {
    module.exports = {
      name: "tuf-js",
      version: "6.0.3",
      description: "JavaScript implementation of The Update Framework (TUF)",
      main: "dist/index.js",
      types: "dist/index.d.ts",
      scripts: {
        build: "tsc --build tsconfig.build.json",
        clean: "rm -rf dist && rm tsconfig.build.tsbuildinfo",
        test: "jest"
      },
      repository: {
        type: "git",
        url: "git+https://github.com/theupdateframework/tuf-js.git"
      },
      files: [
        "dist"
      ],
      keywords: [
        "tuf",
        "security",
        "update"
      ],
      author: "bdehamer@github.com",
      license: "MIT",
      bugs: {
        url: "https://github.com/theupdateframework/tuf-js/issues"
      },
      homepage: "https://github.com/theupdateframework/tuf-js/tree/main/packages/client#readme",
      devDependencies: {
        "@tufjs/repo-mock": "5.0.3",
        "@types/debug": "^4.1.13",
        "@types/retry": "^0.12.5"
      },
      dependencies: {
        "@gar/promise-retry": "^1.0.3",
        "@tufjs/models": "5.0.3",
        debug: "^4.4.3"
      },
      engines: {
        node: "^22.22.2 || ^24.15.0 || >=26.0.0"
      }
    };
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/config.js
var require_config = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/config.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.defaultConfig = void 0;
    exports.defaultConfig = {
      maxRootRotations: 256,
      maxDelegations: 32,
      rootMaxLength: 512e3,
      //bytes
      timestampMaxLength: 16384,
      // bytes
      snapshotMaxLength: 2e6,
      // bytes
      targetsMaxLength: 5e6,
      // bytes
      prefixTargetsWithHash: true,
      fetchTimeout: 1e5,
      // milliseconds
      fetchRetries: void 0,
      fetchRetry: 2,
      userAgent: ""
    };
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/store.js
var require_store = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/store.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TrustedMetadataStore = void 0;
    var models_1 = require_dist();
    var error_1 = require_error2();
    var TrustedMetadataStore = class {
      trustedSet = {};
      referenceTime;
      constructor(rootData) {
        this.referenceTime = /* @__PURE__ */ new Date();
        this.loadTrustedRoot(rootData);
      }
      get root() {
        if (!this.trustedSet.root) {
          throw new ReferenceError("No trusted root metadata");
        }
        return this.trustedSet.root;
      }
      get timestamp() {
        return this.trustedSet.timestamp;
      }
      get snapshot() {
        return this.trustedSet.snapshot;
      }
      get targets() {
        return this.trustedSet.targets;
      }
      getRole(name) {
        return this.trustedSet[name];
      }
      updateRoot(bytesBuffer) {
        const data = JSON.parse(bytesBuffer.toString("utf8"));
        const newRoot = models_1.Metadata.fromJSON(models_1.MetadataKind.Root, data);
        if (newRoot.signed.type != models_1.MetadataKind.Root) {
          throw new error_1.RepositoryError(`Expected 'root', got ${newRoot.signed.type}`);
        }
        this.root.verifyDelegate(models_1.MetadataKind.Root, newRoot);
        if (newRoot.signed.version != this.root.signed.version + 1) {
          throw new error_1.BadVersionError(`Expected version ${this.root.signed.version + 1}, got ${newRoot.signed.version}`);
        }
        newRoot.verifyDelegate(models_1.MetadataKind.Root, newRoot);
        this.trustedSet.root = newRoot;
        return newRoot;
      }
      updateTimestamp(bytesBuffer) {
        if (this.snapshot) {
          throw new error_1.RuntimeError("Cannot update timestamp after snapshot");
        }
        if (this.root.signed.isExpired(this.referenceTime)) {
          throw new error_1.ExpiredMetadataError("Final root.json is expired");
        }
        const data = JSON.parse(bytesBuffer.toString("utf8"));
        const newTimestamp = models_1.Metadata.fromJSON(models_1.MetadataKind.Timestamp, data);
        if (newTimestamp.signed.type != models_1.MetadataKind.Timestamp) {
          throw new error_1.RepositoryError(`Expected 'timestamp', got ${newTimestamp.signed.type}`);
        }
        this.root.verifyDelegate(models_1.MetadataKind.Timestamp, newTimestamp);
        if (this.timestamp) {
          if (newTimestamp.signed.version < this.timestamp.signed.version) {
            throw new error_1.BadVersionError(`New timestamp version ${newTimestamp.signed.version} is less than current version ${this.timestamp.signed.version}`);
          }
          if (newTimestamp.signed.version === this.timestamp.signed.version) {
            throw new error_1.EqualVersionError(`New timestamp version ${newTimestamp.signed.version} is equal to current version ${this.timestamp.signed.version}`);
          }
          const snapshotMeta = this.timestamp.signed.snapshotMeta;
          const newSnapshotMeta = newTimestamp.signed.snapshotMeta;
          if (newSnapshotMeta.version < snapshotMeta.version) {
            throw new error_1.BadVersionError(`New snapshot version ${newSnapshotMeta.version} is less than current version ${snapshotMeta.version}`);
          }
        }
        this.trustedSet.timestamp = newTimestamp;
        this.checkFinalTimestamp();
        return newTimestamp;
      }
      updateSnapshot(bytesBuffer, trusted = false) {
        if (!this.timestamp) {
          throw new error_1.RuntimeError("Cannot update snapshot before timestamp");
        }
        if (this.targets) {
          throw new error_1.RuntimeError("Cannot update snapshot after targets");
        }
        this.checkFinalTimestamp();
        const snapshotMeta = this.timestamp.signed.snapshotMeta;
        if (!trusted) {
          snapshotMeta.verify(bytesBuffer);
        }
        const data = JSON.parse(bytesBuffer.toString("utf8"));
        const newSnapshot = models_1.Metadata.fromJSON(models_1.MetadataKind.Snapshot, data);
        if (newSnapshot.signed.type != models_1.MetadataKind.Snapshot) {
          throw new error_1.RepositoryError(`Expected 'snapshot', got ${newSnapshot.signed.type}`);
        }
        this.root.verifyDelegate(models_1.MetadataKind.Snapshot, newSnapshot);
        if (this.snapshot) {
          Object.entries(this.snapshot.signed.meta).forEach(([fileName, fileInfo]) => {
            const newFileInfo = newSnapshot.signed.meta[fileName];
            if (!newFileInfo) {
              throw new error_1.RepositoryError(`Missing file ${fileName} in new snapshot`);
            }
            if (newFileInfo.version < fileInfo.version) {
              throw new error_1.BadVersionError(`New version ${newFileInfo.version} of ${fileName} is less than current version ${fileInfo.version}`);
            }
          });
        }
        this.trustedSet.snapshot = newSnapshot;
        this.checkFinalSnapsnot();
        return newSnapshot;
      }
      updateDelegatedTargets(bytesBuffer, roleName, delegatorName) {
        if (!this.snapshot) {
          throw new error_1.RuntimeError("Cannot update delegated targets before snapshot");
        }
        this.checkFinalSnapsnot();
        const delegator = this.trustedSet[delegatorName];
        if (!delegator) {
          throw new error_1.RuntimeError(`No trusted ${delegatorName} metadata`);
        }
        const meta3 = this.snapshot.signed.meta?.[`${roleName}.json`];
        if (!meta3) {
          throw new error_1.RepositoryError(`Missing ${roleName}.json in snapshot`);
        }
        meta3.verify(bytesBuffer);
        const data = JSON.parse(bytesBuffer.toString("utf8"));
        const newDelegate = models_1.Metadata.fromJSON(models_1.MetadataKind.Targets, data);
        if (newDelegate.signed.type != models_1.MetadataKind.Targets) {
          throw new error_1.RepositoryError(`Expected 'targets', got ${newDelegate.signed.type}`);
        }
        delegator.verifyDelegate(roleName, newDelegate);
        const version2 = newDelegate.signed.version;
        if (version2 != meta3.version) {
          throw new error_1.BadVersionError(`Version ${version2} of ${roleName} does not match snapshot version ${meta3.version}`);
        }
        if (newDelegate.signed.isExpired(this.referenceTime)) {
          throw new error_1.ExpiredMetadataError(`${roleName}.json is expired`);
        }
        this.trustedSet[roleName] = newDelegate;
      }
      // Verifies and loads data as trusted root metadata.
      // Note that an expired initial root is still considered valid.
      loadTrustedRoot(bytesBuffer) {
        const data = JSON.parse(bytesBuffer.toString("utf8"));
        const root = models_1.Metadata.fromJSON(models_1.MetadataKind.Root, data);
        if (root.signed.type != models_1.MetadataKind.Root) {
          throw new error_1.RepositoryError(`Expected 'root', got ${root.signed.type}`);
        }
        root.verifyDelegate(models_1.MetadataKind.Root, root);
        this.trustedSet["root"] = root;
      }
      checkFinalTimestamp() {
        if (!this.timestamp) {
          throw new ReferenceError("No trusted timestamp metadata");
        }
        if (this.timestamp.signed.isExpired(this.referenceTime)) {
          throw new error_1.ExpiredMetadataError("Final timestamp.json is expired");
        }
      }
      checkFinalSnapsnot() {
        if (!this.snapshot) {
          throw new ReferenceError("No trusted snapshot metadata");
        }
        if (!this.timestamp) {
          throw new ReferenceError("No trusted timestamp metadata");
        }
        if (this.snapshot.signed.isExpired(this.referenceTime)) {
          throw new error_1.ExpiredMetadataError("snapshot.json is expired");
        }
        const snapshotMeta = this.timestamp.signed.snapshotMeta;
        if (this.snapshot.signed.version !== snapshotMeta.version) {
          throw new error_1.BadVersionError("Snapshot version doesn't match timestamp");
        }
      }
    };
    exports.TrustedMetadataStore = TrustedMetadataStore;
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/utils/url.js
var require_url = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/utils/url.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.join = join22;
    var url_1 = __require("url");
    function join22(base, path) {
      return new url_1.URL(ensureTrailingSlash(base) + removeLeadingSlash(path)).toString();
    }
    function ensureTrailingSlash(path) {
      return path.endsWith("/") ? path : path + "/";
    }
    function removeLeadingSlash(path) {
      return path.startsWith("/") ? path.slice(1) : path;
    }
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/updater.js
var require_updater = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/updater.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Updater = void 0;
    var models_1 = require_dist();
    var debug_1 = __importDefault(require_src());
    var fs = __importStar(__require("fs"));
    var path = __importStar(__require("path"));
    var package_json_1 = require_package();
    var config_1 = require_config();
    var error_1 = require_error2();
    var fetcher_1 = require_fetcher();
    var store_1 = require_store();
    var url2 = __importStar(require_url());
    var log = (0, debug_1.default)("tuf:cache");
    var Updater = class {
      dir;
      metadataBaseUrl;
      targetDir;
      targetBaseUrl;
      forceCache;
      trustedSet;
      config;
      fetcher;
      constructor(options) {
        const { metadataDir, metadataBaseUrl, targetDir, targetBaseUrl, fetcher, config: config2 } = options;
        this.dir = metadataDir;
        this.metadataBaseUrl = metadataBaseUrl;
        this.targetDir = targetDir;
        this.targetBaseUrl = targetBaseUrl;
        this.forceCache = options.forceCache ?? false;
        const data = this.loadLocalMetadata(models_1.MetadataKind.Root);
        this.trustedSet = new store_1.TrustedMetadataStore(data);
        this.config = { ...config_1.defaultConfig, ...config2 };
        const userAgent = config2?.userAgent ? `${config2.userAgent} tuf-js/${package_json_1.version}` : `tuf-js/${package_json_1.version}`;
        this.fetcher = fetcher || new fetcher_1.DefaultFetcher({
          userAgent,
          timeout: this.config.fetchTimeout,
          retry: this.config.fetchRetries ?? this.config.fetchRetry
        });
      }
      // refresh and load the metadata before downloading the target
      // refresh should be called once after the client is initialized
      async refresh() {
        if (this.forceCache) {
          try {
            await this.loadTimestamp({ checkRemote: false });
          } catch (error2) {
            await this.loadRoot();
            await this.loadTimestamp();
          }
        } else {
          await this.loadRoot();
          await this.loadTimestamp();
        }
        await this.loadSnapshot();
        await this.loadTargets(models_1.MetadataKind.Targets, models_1.MetadataKind.Root);
      }
      // Returns the TargetFile instance with information for the given target path.
      //
      // Implicitly calls refresh if it hasn't already been called.
      async getTargetInfo(targetPath) {
        if (!this.trustedSet.targets) {
          await this.refresh();
        }
        return this.preorderDepthFirstWalk(targetPath);
      }
      async downloadTarget(targetInfo, filePath, targetBaseUrl) {
        const targetPath = filePath || this.generateTargetPath(targetInfo);
        if (!targetBaseUrl) {
          if (!this.targetBaseUrl) {
            throw new error_1.ValueError("Target base URL not set");
          }
          targetBaseUrl = this.targetBaseUrl;
        }
        let targetFilePath = targetInfo.path;
        const consistentSnapshot = this.trustedSet.root.signed.consistentSnapshot;
        if (consistentSnapshot && this.config.prefixTargetsWithHash) {
          const hashes = Object.values(targetInfo.hashes);
          const { dir, base } = path.parse(targetFilePath);
          const filename = `${hashes[0]}.${base}`;
          targetFilePath = dir ? `${dir}/${filename}` : filename;
        }
        const targetUrl = url2.join(targetBaseUrl, targetFilePath);
        await this.fetcher.downloadFile(targetUrl, targetInfo.length, async (fileName) => {
          await targetInfo.verify(fs.createReadStream(fileName));
          log("WRITE %s", targetPath);
          fs.copyFileSync(fileName, targetPath);
        });
        return targetPath;
      }
      async findCachedTarget(targetInfo, filePath) {
        if (!filePath) {
          filePath = this.generateTargetPath(targetInfo);
        }
        try {
          if (fs.existsSync(filePath)) {
            await targetInfo.verify(fs.createReadStream(filePath));
            return filePath;
          }
        } catch (error2) {
          return;
        }
        return;
      }
      loadLocalMetadata(fileName) {
        const filePath = path.join(this.dir, `${fileName}.json`);
        log("READ %s", filePath);
        return fs.readFileSync(filePath);
      }
      // Sequentially load and persist on local disk every newer root metadata
      // version available on the remote.
      // Client workflow 5.3: update root role
      async loadRoot() {
        const rootVersion = this.trustedSet.root.signed.version;
        const lowerBound = rootVersion + 1;
        const upperBound = lowerBound + this.config.maxRootRotations;
        for (let version2 = lowerBound; version2 < upperBound; version2++) {
          const rootUrl = url2.join(this.metadataBaseUrl, `${version2}.root.json`);
          try {
            const bytesData = await this.fetcher.downloadBytes(rootUrl, this.config.rootMaxLength);
            this.trustedSet.updateRoot(bytesData);
            this.persistMetadata(models_1.MetadataKind.Root, bytesData);
          } catch (error2) {
            if (error2 instanceof error_1.DownloadHTTPError) {
              if ([403, 404].includes(error2.statusCode)) {
                break;
              }
            }
            throw error2;
          }
        }
      }
      // Load local and remote timestamp metadata.
      // Client workflow 5.4: update timestamp role
      async loadTimestamp({ checkRemote } = { checkRemote: true }) {
        try {
          const data = this.loadLocalMetadata(models_1.MetadataKind.Timestamp);
          this.trustedSet.updateTimestamp(data);
          if (!checkRemote) {
            return;
          }
        } catch (error2) {
        }
        const timestampUrl = url2.join(this.metadataBaseUrl, "timestamp.json");
        const bytesData = await this.fetcher.downloadBytes(timestampUrl, this.config.timestampMaxLength);
        try {
          this.trustedSet.updateTimestamp(bytesData);
        } catch (error2) {
          if (error2 instanceof error_1.EqualVersionError) {
            return;
          }
          throw error2;
        }
        this.persistMetadata(models_1.MetadataKind.Timestamp, bytesData);
      }
      // Load local and remote snapshot metadata.
      // Client workflow 5.5: update snapshot role
      async loadSnapshot() {
        try {
          const data = this.loadLocalMetadata(models_1.MetadataKind.Snapshot);
          this.trustedSet.updateSnapshot(data, true);
        } catch (error2) {
          if (!this.trustedSet.timestamp) {
            throw new ReferenceError("No timestamp metadata", { cause: error2 });
          }
          const snapshotMeta = this.trustedSet.timestamp.signed.snapshotMeta;
          const maxLength = snapshotMeta.length || this.config.snapshotMaxLength;
          const version2 = this.trustedSet.root.signed.consistentSnapshot ? snapshotMeta.version : void 0;
          const snapshotUrl = url2.join(this.metadataBaseUrl, version2 ? `${version2}.snapshot.json` : "snapshot.json");
          try {
            const bytesData = await this.fetcher.downloadBytes(snapshotUrl, maxLength);
            this.trustedSet.updateSnapshot(bytesData);
            this.persistMetadata(models_1.MetadataKind.Snapshot, bytesData);
          } catch (error3) {
            throw new error_1.RuntimeError(`Unable to load snapshot metadata error ${error3}`);
          }
        }
      }
      // Load local and remote targets metadata.
      // Client workflow 5.6: update targets role
      async loadTargets(role, parentRole) {
        const cachedRole = this.trustedSet.getRole(role);
        if (cachedRole) {
          const delegator = this.trustedSet.getRole(parentRole);
          if (!delegator) {
            throw new error_1.RuntimeError(`No trusted ${parentRole} metadata`);
          }
          delegator.verifyDelegate(role, cachedRole);
          return cachedRole;
        }
        try {
          const buffer = this.loadLocalMetadata(role);
          this.trustedSet.updateDelegatedTargets(buffer, role, parentRole);
        } catch (error2) {
          if (!this.trustedSet.snapshot) {
            throw new ReferenceError("No snapshot metadata", { cause: error2 });
          }
          const metaInfo = this.trustedSet.snapshot.signed.meta[`${role}.json`];
          const maxLength = metaInfo.length || this.config.targetsMaxLength;
          const version2 = this.trustedSet.root.signed.consistentSnapshot ? metaInfo.version : void 0;
          const encodedRole = encodeURIComponent(role);
          const metadataUrl = url2.join(this.metadataBaseUrl, version2 ? `${version2}.${encodedRole}.json` : `${encodedRole}.json`);
          try {
            const bytesData = await this.fetcher.downloadBytes(metadataUrl, maxLength);
            this.trustedSet.updateDelegatedTargets(bytesData, role, parentRole);
            this.persistMetadata(role, bytesData);
          } catch (error3) {
            throw new error_1.RuntimeError(`Unable to load targets error ${error3}`);
          }
        }
        return this.trustedSet.getRole(role);
      }
      async preorderDepthFirstWalk(targetPath) {
        const delegationsToVisit = [
          {
            roleName: models_1.MetadataKind.Targets,
            parentRoleName: models_1.MetadataKind.Root
          }
        ];
        const visitedRoleNames = /* @__PURE__ */ new Set();
        while (visitedRoleNames.size <= this.config.maxDelegations && delegationsToVisit.length > 0) {
          const { roleName, parentRoleName } = delegationsToVisit.pop();
          if (visitedRoleNames.has(roleName)) {
            continue;
          }
          const targets = (await this.loadTargets(roleName, parentRoleName))?.signed;
          if (!targets) {
            continue;
          }
          const target = targets.targets?.[targetPath];
          if (target) {
            return target;
          }
          visitedRoleNames.add(roleName);
          if (targets.delegations) {
            const childRolesToVisit = [];
            const rolesForTarget = targets.delegations.rolesForTarget(targetPath);
            for (const { role: childName, terminating } of rolesForTarget) {
              childRolesToVisit.push({
                roleName: childName,
                parentRoleName: roleName
              });
              if (terminating) {
                delegationsToVisit.splice(0);
                break;
              }
            }
            childRolesToVisit.reverse();
            delegationsToVisit.push(...childRolesToVisit);
          }
        }
        return;
      }
      generateTargetPath(targetInfo) {
        if (!this.targetDir) {
          throw new error_1.ValueError("Target directory not set");
        }
        const filePath = encodeURIComponent(targetInfo.path);
        return path.join(this.targetDir, filePath);
      }
      persistMetadata(metaDataName, bytesData) {
        const encodedName = encodeURIComponent(metaDataName);
        try {
          const filePath = path.join(this.dir, `${encodedName}.json`);
          log("WRITE %s", filePath);
          fs.writeFileSync(filePath, bytesData.toString("utf8"));
        } catch (error2) {
          throw new error_1.PersistError(`Failed to persist metadata ${encodedName} error: ${error2}`);
        }
      }
    };
    exports.Updater = Updater;
  }
});

// ../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/index.js
var require_dist2 = __commonJS({
  "../../node_modules/.pnpm/tuf-js@6.0.3/node_modules/tuf-js/dist/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Updater = exports.BaseFetcher = exports.TargetFile = void 0;
    var models_1 = require_dist();
    Object.defineProperty(exports, "TargetFile", { enumerable: true, get: function() {
      return models_1.TargetFile;
    } });
    var fetcher_1 = require_fetcher();
    Object.defineProperty(exports, "BaseFetcher", { enumerable: true, get: function() {
      return fetcher_1.BaseFetcher;
    } });
    var updater_1 = require_updater();
    Object.defineProperty(exports, "Updater", { enumerable: true, get: function() {
      return updater_1.Updater;
    } });
  }
});

// src/commands/login.ts
import { setTimeout as delay } from "timers/promises";
import { spawn } from "child_process";
import { platform } from "os";

// src/config.ts
import { readFile, writeFile, mkdir } from "fs/promises";
import { dirname } from "path";

// src/paths.ts
import { homedir } from "os";
import { join } from "path";
function granthiaaiDir() {
  return join(homedir(), ".granthiaai");
}
function credentialsPath() {
  return join(granthiaaiDir(), "credentials.json");
}
function configPath() {
  return join(granthiaaiDir(), "config.json");
}
function syncLogPath() {
  return join(granthiaaiDir(), "sync.log");
}
function refreshLockPath() {
  return join(granthiaaiDir(), "refresh.lock");
}
function lastFullScanPath() {
  return join(granthiaaiDir(), "last-full-scan");
}
function fullScanLockPath() {
  return join(granthiaaiDir(), "full-scan.lock");
}
function lastSuccessPath() {
  return join(granthiaaiDir(), "last-success");
}
function cursorPath(sessionPath) {
  return sessionPath + ".granthiaai-cursor";
}
var PENDING_SUFFIX = ".granthiaai-pending";
function pendingPath(sessionPath) {
  return sessionPath + PENDING_SUFFIX;
}
function promptPath(sessionPath) {
  return sessionPath + ".granthiaai-prompt";
}
function attemptsPath(sessionPath) {
  return sessionPath + ".granthiaai-attempts";
}
function lockPath(sessionPath) {
  return sessionPath + ".granthiaai-lock";
}
function claudeProjectsDir() {
  return join(homedir(), ".claude", "projects");
}
function updateLockPath() {
  return join(granthiaaiDir(), "update.lock");
}

// src/config.ts
var DEFAULT_LOG = {
  max_bytes: 5 * 1024 * 1024,
  max_rotations: 3,
  retention_days: 7
};
var DEFAULT_CLIENT_ID = "granthiaai-cli";
var DEFAULT_ISSUER_URL = "https://auth.granthia.ai/realms/granthiaai";
var DEFAULT_ENGINE_URL = "https://search.granthia.ai";
var DEFAULT_CONTROL_URL = "https://granthia.ai";
function envUrl(name) {
  const v = process.env[name];
  return v && v.length > 0 ? v : void 0;
}
function withDefaults(raw) {
  return {
    engine_url: raw.engine_url ?? envUrl("GRANTHIAAI_ENGINE_URL") ?? DEFAULT_ENGINE_URL,
    issuer_url: raw.issuer_url ?? envUrl("GRANTHIAAI_ISSUER_URL") ?? raw.learned_issuer_url ?? DEFAULT_ISSUER_URL,
    issuer_explicit: raw.issuer_url !== void 0 || envUrl("GRANTHIAAI_ISSUER_URL") !== void 0,
    control_url: raw.control_url ?? envUrl("GRANTHIAAI_CONTROL_URL") ?? DEFAULT_CONTROL_URL,
    client_id: raw.client_id ?? DEFAULT_CLIENT_ID,
    excluded_projects: raw.excluded_projects ?? [],
    log: { ...DEFAULT_LOG, ...raw.log ?? {} }
  };
}
async function loadConfig() {
  return withDefaults(await readRawConfig());
}
var UPDATE_CHANNELS = ["stable", "beta", "qa"];
async function updateChannelSetting() {
  const v = (await readRawConfig()).channel;
  return UPDATE_CHANNELS.find((c) => c === v) ?? "stable";
}
async function saveUpdateChannel(channel) {
  const raw = await readRawConfig();
  if (raw.channel === channel) return;
  await mkdir(dirname(configPath()), { recursive: true });
  await writeFile(configPath(), `${JSON.stringify({ ...raw, channel }, null, 2)}
`);
}
async function tenantInternalLearned() {
  const raw = await readRawConfig();
  const v = raw.learned_tenant_internal;
  if (typeof v !== "boolean") return void 0;
  const from = raw.learned_tenant_internal_from;
  if (typeof from === "string" && from !== withDefaults(raw).control_url) return void 0;
  return v;
}
async function saveTenantInternal(internal) {
  const raw = await readRawConfig();
  const from = withDefaults(raw).control_url;
  if (raw.learned_tenant_internal === internal && raw.learned_tenant_internal_from === from) return;
  await mkdir(dirname(configPath()), { recursive: true });
  await writeFile(
    configPath(),
    `${JSON.stringify({ ...raw, learned_tenant_internal: internal, learned_tenant_internal_from: from }, null, 2)}
`
  );
}
async function forgetTenantInternal() {
  const raw = await readRawConfig();
  if (raw.learned_tenant_internal === void 0 && raw.learned_tenant_internal_from === void 0) return;
  const { learned_tenant_internal: _forgotten, learned_tenant_internal_from: _from, ...rest } = raw;
  await writeFile(configPath(), `${JSON.stringify(rest, null, 2)}
`);
}
async function siteClientVersion() {
  const v = (await readRawConfig()).site_client_version;
  return typeof v === "string" ? v : void 0;
}
async function saveSiteClientVersion(version2) {
  const raw = await readRawConfig();
  if (raw.site_client_version === version2) return;
  const { site_client_version: _old, ...rest } = raw;
  await mkdir(dirname(configPath()), { recursive: true });
  await writeFile(configPath(), `${JSON.stringify(version2 === void 0 ? rest : { ...rest, site_client_version: version2 }, null, 2)}
`);
}
async function autoUpdateSetting() {
  const v = (await readRawConfig()).auto_update;
  return typeof v === "boolean" ? v : void 0;
}
async function readRawConfig() {
  try {
    return JSON.parse(await readFile(configPath(), "utf-8"));
  } catch {
    return {};
  }
}
async function saveEngineUrl(engineUrl) {
  const raw = await readRawConfig();
  if (raw.engine_url === engineUrl) return;
  const next = { ...raw, engine_url: engineUrl };
  await mkdir(dirname(configPath()), { recursive: true });
  await writeFile(configPath(), `${JSON.stringify(next, null, 2)}
`);
}
async function saveIssuerUrl(issuerUrl) {
  const raw = await readRawConfig();
  if (raw.learned_issuer_url === issuerUrl) return;
  const next = { ...raw, learned_issuer_url: issuerUrl };
  await mkdir(dirname(configPath()), { recursive: true });
  await writeFile(configPath(), `${JSON.stringify(next, null, 2)}
`);
}

// src/region.ts
async function fetchPlacement(controlUrl, accessToken, deps = { fetch: globalThis.fetch }) {
  try {
    const url2 = `${controlUrl.replace(/\/+$/, "")}/api/me`;
    const res = await deps.fetch(url2, {
      method: "GET",
      headers: { authorization: `Bearer ${accessToken}` },
      // Bounded. Without a signal, undici waits on its 300s headersTimeout - and the case that
      // stalls is exactly the one this code exists to detect (an endpoint that accepts the TCP
      // connection and then never answers). login() awaits this AFTER writing credentials, so an
      // unbounded wait looks like a five-minute hang and the user kills it.
      signal: AbortSignal.timeout(5e3)
    });
    if (!res?.ok) return null;
    const body = await res.json();
    if (typeof body?.region !== "string" || typeof body?.dataPlaneBaseUrl !== "string") {
      return null;
    }
    if (body.region.length === 0 || body.dataPlaneBaseUrl.length === 0) return null;
    if (!await probe(body.dataPlaneBaseUrl, deps)) return null;
    return { region: body.region, dataPlaneBaseUrl: body.dataPlaneBaseUrl, internal: body.internal === true };
  } catch {
    return null;
  }
}
async function probe(baseUrl, deps) {
  try {
    const res = await deps.fetch(`${baseUrl.replace(/\/+$/, "")}/health`, {
      method: "GET",
      // Same reasoning: a region that accepts the connection and stalls is precisely what a health
      // probe must treat as unhealthy, not as "still thinking".
      signal: AbortSignal.timeout(5e3)
    });
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

// src/control-config.ts
async function fetchControlIssuer(controlUrl, deps = { fetch: globalThis.fetch }) {
  try {
    const url2 = `${controlUrl.replace(/\/+$/, "")}/api/cli-config`;
    const res = await deps.fetch(url2, {
      method: "GET",
      headers: { accept: "application/json" },
      // Bounded, like every other discovery call: this runs before the browser opens, so an
      // endpoint that accepts the connection and then stalls would otherwise hold up login
      // for undici's 300s headersTimeout with nothing on screen.
      signal: AbortSignal.timeout(5e3)
    });
    if (!res?.ok) return null;
    const body = await res.json();
    if (typeof body?.issuer !== "string" || body.issuer.length === 0) return null;
    let parsed;
    try {
      parsed = new URL(body.issuer);
    } catch {
      return null;
    }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return body.issuer;
  } catch {
    return null;
  }
}

// src/claude-settings.ts
import { readFile as readFile2, writeFile as writeFile2, rename, mkdir as mkdir2 } from "fs/promises";
import { homedir as homedir2 } from "os";
import { join as join2, dirname as dirname2 } from "path";
function settingsPath() {
  return join2(homedir2(), ".claude", "settings.json");
}
async function mirrorEngineUrlToClaudeEnv(engineUrl) {
  try {
    const file2 = settingsPath();
    let settings = {};
    try {
      const raw = await readFile2(file2, "utf-8");
      const parsed = JSON.parse(raw);
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return false;
      settings = parsed;
    } catch (err) {
      const code = err?.code;
      if (code !== "ENOENT") return false;
    }
    const env = settings.env;
    if (env !== void 0 && (typeof env !== "object" || env === null || Array.isArray(env))) {
      return false;
    }
    if (env?.GRANTHIAAI_ENGINE_URL === engineUrl) return false;
    settings.env = { ...env ?? {}, GRANTHIAAI_ENGINE_URL: engineUrl };
    await mkdir2(dirname2(file2), { recursive: true });
    const tmp = `${file2}.granthiaai.${process.pid}.tmp`;
    await writeFile2(tmp, `${JSON.stringify(settings, null, 2)}
`);
    await rename(tmp, file2);
    return true;
  } catch {
    return false;
  }
}

// src/credentials.ts
import { chmod, mkdir as mkdir3, open, readFile as readFile3, rm, writeFile as writeFile3 } from "fs/promises";
async function readCredentials() {
  try {
    return JSON.parse(await readFile3(credentialsPath(), "utf-8"));
  } catch {
    return null;
  }
}
async function writeCredentials(creds) {
  await mkdir3(granthiaaiDir(), { recursive: true });
  await writeFile3(credentialsPath(), JSON.stringify(creds, null, 2), { mode: 384 });
  await chmod(credentialsPath(), 384);
}
async function markRefreshRejected(refusedToken, now) {
  const current = await readCredentials();
  if (current === null || current.refresh_token !== refusedToken) return;
  const marked = JSON.stringify({ ...current, refresh_rejected_at: now }, null, 2);
  let handle;
  try {
    handle = await open(credentialsPath(), "r+");
  } catch {
    return;
  }
  try {
    await handle.truncate(0);
    await handle.write(marked, 0);
  } finally {
    await handle.close();
  }
}
async function clearCredentials() {
  await rm(credentialsPath(), { force: true });
}

// src/oauth.ts
import { createHash, randomBytes } from "crypto";
import { createServer } from "http";
function base64url(buf) {
  return buf.toString("base64url");
}
function makePkce(makeVerifier) {
  const verifier = makeVerifier ? makeVerifier() : base64url(randomBytes(32));
  const challenge = base64url(createHash("sha256").update(verifier).digest());
  return { verifier, challenge };
}
async function postForm(fetchFn, url2, fields) {
  return fetchFn(url2, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields).toString()
  });
}
var ServiceUnreachableError = class extends Error {
};
async function reachableFetch(fetchFn, url2, init) {
  try {
    return await fetchFn(url2, init);
  } catch (err) {
    const code = err.cause?.code;
    let where;
    try {
      where = new URL(url2).origin;
    } catch {
      where = url2;
    }
    throw new ServiceUnreachableError(
      `Granthia service not reachable at ${where}` + (code ? ` (${code})` : "") + `. Check engine_url / issuer_url in ~/.granthiaai/config.json (or GRANTHIAAI_ENGINE_URL / GRANTHIAAI_ISSUER_URL), and that the service is up.`
    );
  }
}
async function discoverEndpoints(issuerUrl, fetchFn) {
  const url2 = `${issuerUrl.replace(/\/+$/, "")}/.well-known/openid-configuration`;
  const res = await reachableFetch(fetchFn, url2);
  if (!res.ok) throw new Error(`OIDC discovery failed (${res.status}) at ${url2}`);
  const doc = await res.json();
  if (!doc.token_endpoint) {
    throw new Error("OIDC metadata is missing token_endpoint");
  }
  return {
    authorization_endpoint: doc.authorization_endpoint,
    device_authorization_endpoint: doc.device_authorization_endpoint,
    token_endpoint: doc.token_endpoint
  };
}
function toCredentials(token, now) {
  return {
    access_token: token.access_token,
    refresh_token: token.refresh_token,
    expires_at: now + token.expires_in * 1e3
  };
}
async function login(opts, deps) {
  const endpoints = await discoverEndpoints(opts.issuerUrl, deps.fetch);
  const deviceEndpoint = endpoints.device_authorization_endpoint;
  if (!deviceEndpoint) {
    throw new Error("OIDC metadata is missing device_authorization_endpoint");
  }
  const pkce = makePkce(deps.makeVerifier);
  const scope = opts.scope ?? "openid offline_access";
  const startRes = await postForm(deps.fetch, deviceEndpoint, {
    client_id: opts.clientId,
    scope,
    code_challenge: pkce.challenge,
    code_challenge_method: "S256"
  });
  if (!startRes.ok) {
    throw new Error(`device authorization request failed (${startRes.status})`);
  }
  const auth = await startRes.json();
  const verifyUrl = auth.verification_uri_complete ?? auth.verification_uri;
  deps.log(
    `A browser window will open to approve Granthia sync.
If it does not open, visit this URL to authorize:
  ${verifyUrl}
(enter code ${auth.user_code} if asked)`
  );
  deps.openBrowser?.(verifyUrl);
  let intervalMs = (auth.interval ?? 5) * 1e3;
  const deadline = deps.now() + auth.expires_in * 1e3;
  for (; ; ) {
    if (deps.now() >= deadline) {
      throw new Error("device authorization expired before approval; run `granthiaai login` again");
    }
    await deps.sleep(intervalMs);
    const res = await postForm(deps.fetch, endpoints.token_endpoint, {
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      device_code: auth.device_code,
      client_id: opts.clientId,
      code_verifier: pkce.verifier
    });
    if (res.ok) {
      const token = await res.json();
      return toCredentials(token, deps.now());
    }
    const body = await res.json().catch(() => ({}));
    switch (body.error) {
      case "authorization_pending":
        continue;
      case "slow_down":
        intervalMs += 5e3;
        continue;
      case "expired_token":
        throw new Error("device authorization expired before approval; run `granthiaai login` again");
      case "access_denied":
        throw new Error("authorization was denied");
      default:
        throw new Error(`token request failed (${res.status})${body.error ? `: ${body.error}` : ""}`);
    }
  }
}
var DEFAULT_BROWSER_TIMEOUT_MS = 5 * 6e4;
var PROBE_TIMEOUT_MS = 3e3;
async function defaultProbe(url2, fetchImpl) {
  try {
    const res = await fetchImpl(url2, {
      method: "HEAD",
      // MUST NOT follow redirects. A deployment older than this CLI has /cli-login in
      // neither PUBLIC_PATHS nor PUBLIC_PREFIXES, so middleware answers this unauthenticated
      // HEAD with a 307 to /login - and Node's fetch defaults to following that, handing
      // back the sign-in page's own 200. A probe that follows would then report the
      // BRANDED PAGE reachable on precisely the deployment it exists to detect: the CLI
      // opens /cli-login, the browser is bounced to the web sign-in page instead, the
      // loopback listener never sees an authorization code, and login hangs for the full
      // 5-minute browser timeout before failing. Asking for the raw response instead (and
      // requiring a genuine 200, not the 307 a redirect produces) is what keeps this a
      // fallback rather than a hang. Do not "simplify" this back to a plain fetch.
      redirect: "manual",
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS)
    });
    return res.status === 200;
  } catch {
    return false;
  }
}
async function loginViaBrowser(opts, deps) {
  const endpoints = await discoverEndpoints(opts.issuerUrl, deps.fetch);
  if (!endpoints.authorization_endpoint) {
    throw new Error("OIDC metadata is missing authorization_endpoint");
  }
  const pkce = makePkce(deps.makeVerifier);
  const state = deps.makeState ? deps.makeState() : base64url(randomBytes(16));
  const scope = opts.scope ?? "openid offline_access";
  const listener = await (deps.listen ?? defaultLoopbackListener)();
  try {
    const authParams = new URLSearchParams({
      client_id: opts.clientId,
      redirect_uri: listener.redirectUri,
      response_type: "code",
      scope,
      code_challenge: pkce.challenge,
      code_challenge_method: "S256",
      state
    });
    const directUrl = new URL(endpoints.authorization_endpoint);
    directUrl.search = authParams.toString();
    let target = directUrl.toString();
    let branded = false;
    const issuersAgree = opts.controlPlaneIssuer === opts.issuerUrl;
    if (opts.controlUrl && issuersAgree) {
      const chooser = new URL("/cli-login", opts.controlUrl);
      const probe2 = deps.probe ?? ((u) => defaultProbe(u, deps.fetch));
      let reachable = false;
      try {
        reachable = await probe2(chooser.toString());
      } catch {
        reachable = false;
      }
      if (reachable) {
        chooser.search = authParams.toString();
        target = chooser.toString();
        branded = true;
      } else {
        deps.log(
          `The Granthia sign-in page was not reachable at ${chooser.origin}; using the identity provider's sign-in page instead.`
        );
      }
    } else if (opts.controlUrl && opts.controlPlaneIssuer) {
      deps.log(
        `The control plane at ${new URL(opts.controlUrl).origin} signs in against ${opts.controlPlaneIssuer}, but this client is configured for ${opts.issuerUrl}; using the identity provider's sign-in page instead. Set control_url and issuer_url to the same environment in ~/.granthiaai/config.json to use the Granthia sign-in page.`
      );
    } else if (opts.controlUrl) {
      let where;
      try {
        where = new URL(opts.controlUrl).origin;
      } catch {
        where = opts.controlUrl;
      }
      if (where === "null") where = opts.controlUrl;
      deps.log(
        `Could not confirm which identity provider ${where} signs in against; using the identity provider's sign-in page instead.`
      );
    }
    deps.log(
      `A browser window will open to ${branded ? "sign in to Granthia" : "sign in"}.
If it does not open, visit this URL to continue:
  ${target}`
    );
    deps.openBrowser?.(target);
    const code = await listener.waitForCode(state, deps.timeoutMs ?? DEFAULT_BROWSER_TIMEOUT_MS);
    const res = await postForm(deps.fetch, endpoints.token_endpoint, {
      grant_type: "authorization_code",
      code,
      redirect_uri: listener.redirectUri,
      client_id: opts.clientId,
      code_verifier: pkce.verifier
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(
        `token exchange failed (${res.status})${body.error ? `: ${body.error}` : ""} at ${opts.issuerUrl}`
      );
    }
    const token = await res.json();
    return toCredentials(token, deps.now());
  } finally {
    listener.close();
  }
}
function callbackPage(ok2) {
  const message = `${ok2 ? "Signed in to Granthia CLI" : "Sign-in failed"}. You can close this tab and return to the terminal.`;
  const [tint, ink, icon] = ok2 ? ["#ebf8ee", "#18803f", "m9 12 2 2 4-4"] : ["#f8e1e1", "#b4232b", "m15 9-6 6m0-6 6 6"];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Granthia</title></head><body style="margin:0;min-height:100vh;display:grid;place-items:center;font-family:Figtree,system-ui,sans-serif;color:#17191f;background:#f6f7f9"><main style="max-width:28rem;padding:2rem;text-align:center"><span style="display:inline-grid;place-items:center;width:48px;height:48px;border-radius:50%;background:${tint}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="${icon}"/></svg></span><p role="status" style="margin:1rem 0 0;font-size:15px;line-height:1.6">${message}</p></main></body></html>`;
}
function defaultLoopbackListener() {
  let resolveCode;
  let rejectCode;
  const codePromise = new Promise((resolve2, reject) => {
    resolveCode = resolve2;
    rejectCode = reject;
  });
  let expectedState = "";
  const server = createServer((req, res) => {
    const reqUrl = new URL(req.url ?? "/", "http://127.0.0.1");
    if (reqUrl.pathname !== "/callback") {
      res.writeHead(404, { Connection: "close" }).end();
      return;
    }
    const error2 = reqUrl.searchParams.get("error");
    const code = reqUrl.searchParams.get("code");
    const state = reqUrl.searchParams.get("state");
    const send = (ok2) => {
      res.writeHead(200, { "Content-Type": "text/html", Connection: "close" }).end(callbackPage(ok2));
    };
    if (error2) {
      send(false);
      rejectCode(new Error(`authorization failed: ${error2}`));
    } else if (!code || state !== expectedState) {
      send(false);
      rejectCode(new Error("invalid authorization response (state mismatch)"));
    } else {
      send(true);
      resolveCode(code);
    }
  });
  return new Promise((resolve2, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve2({
        redirectUri: `http://127.0.0.1:${port}/callback`,
        waitForCode: (state, timeoutMs) => {
          expectedState = state;
          let timer;
          const timeout = new Promise((_, rej) => {
            timer = setTimeout(
              () => rej(
                new Error(
                  "timed out waiting for browser sign-in; run `granthiaai login` again"
                )
              ),
              timeoutMs
            );
          });
          return Promise.race([codePromise, timeout]).finally(() => clearTimeout(timer));
        },
        // Force-destroy any lingering (e.g. browser preconnect) sockets so the
        // process exits promptly; server.close() alone would wait for them.
        close: () => {
          server.closeAllConnections();
          server.close();
        }
      });
    });
  });
}
async function refresh(opts, refreshToken, deps) {
  let endpoints;
  try {
    endpoints = await discoverEndpoints(opts.issuerUrl, deps.fetch);
  } catch (err) {
    return { kind: "outage", message: err.message };
  }
  let res;
  try {
    res = await postForm(deps.fetch, endpoints.token_endpoint, {
      grant_type: "refresh_token",
      client_id: opts.clientId,
      refresh_token: refreshToken
    });
  } catch (err) {
    return { kind: "outage", message: err.message };
  }
  if (res.ok) {
    const token = await res.json();
    return {
      kind: "ok",
      credentials: toCredentials(
        { access_token: token.access_token, refresh_token: token.refresh_token ?? refreshToken, expires_in: token.expires_in },
        deps.now()
      )
    };
  }
  if (res.status >= 400 && res.status < 500) {
    const body = await res.json().catch(() => ({}));
    return { kind: "rejected", message: body.error ?? `refresh rejected (${res.status})` };
  }
  return { kind: "outage", message: `refresh failed (${res.status})` };
}

// src/commands/login.ts
function openBrowser(url2) {
  let cmd;
  let args;
  switch (platform()) {
    case "darwin":
      cmd = "open";
      args = [url2];
      break;
    case "win32":
      cmd = "rundll32";
      args = ["url.dll,FileProtocolHandler", url2];
      break;
    default:
      cmd = "xdg-open";
      args = [url2];
  }
  try {
    spawn(cmd, args, { stdio: "ignore", detached: true }).on("error", () => {
    }).unref();
  } catch {
  }
}
function defaultOAuthDeps() {
  return {
    fetch: globalThis.fetch,
    now: () => Date.now(),
    sleep: (ms) => delay(ms),
    log: (msg) => console.log(msg),
    openBrowser
  };
}
function defaultBrowserDeps() {
  return {
    fetch: globalThis.fetch,
    now: () => Date.now(),
    log: (msg) => console.log(msg),
    openBrowser
  };
}
async function loginCommand(opts = {}) {
  const config2 = await loadConfig();
  if (!config2.issuer_url) {
    throw new Error(
      "issuer_url is not set. Add it to ~/.granthiaai/config.json (your Granthia OIDC issuer URL)."
    );
  }
  const fetchImpl = opts.deviceDeps?.fetch ?? opts.browserDeps?.fetch ?? globalThis.fetch;
  const controlPlaneIssuer = config2.control_url ? await fetchControlIssuer(config2.control_url, { fetch: fetchImpl }) : null;
  const issuerWasLearned = !config2.issuer_explicit && controlPlaneIssuer !== null;
  const issuerUrl = issuerWasLearned ? controlPlaneIssuer : config2.issuer_url;
  const loginOpts = {
    issuerUrl,
    clientId: config2.client_id,
    // Opens the BRANDED chooser; falls back to the identity provider's page if unreachable
    // OR if it belongs to a different deployment than the one we will redeem at.
    // Only the browser flow uses it - the device grant has no browser to send anywhere.
    controlUrl: config2.control_url,
    controlPlaneIssuer
  };
  let credentials;
  try {
    if (opts.headless) {
      const deps = opts.deviceDeps ?? defaultOAuthDeps();
      deps.log(`Authorizing background sync against ${issuerUrl}`);
      credentials = await login(loginOpts, deps);
    } else {
      const deps = opts.browserDeps ?? defaultBrowserDeps();
      deps.log(`Authorizing background sync against ${issuerUrl}`);
      credentials = await loginViaBrowser(loginOpts, deps);
    }
  } catch (err) {
    throw explainLearnedIssuer(err, config2.control_url, issuerUrl, issuerWasLearned);
  }
  await writeCredentials(credentials);
  if (issuerWasLearned) {
    await saveIssuerUrl(issuerUrl);
  }
  const placement = await fetchPlacement(config2.control_url, credentials.access_token, {
    fetch: fetchImpl
  });
  if (placement) {
    await saveEngineUrl(placement.dataPlaneBaseUrl);
    await saveTenantInternal(placement.internal);
    const mcpUpdated = await mirrorEngineUrlToClaudeEnv(placement.dataPlaneBaseUrl);
    console.log(
      `Your data is stored in the ${placement.region} region (${placement.dataPlaneBaseUrl}).`
    );
    if (mcpUpdated) {
      console.log(
        "Restart Claude Code so search uses your region (background sync already does)."
      );
    }
  }
  console.log("Logged in. Background sync is now authorized.");
}
function explainLearnedIssuer(err, controlUrl, issuerUrl, issuerWasLearned) {
  if (!issuerWasLearned || !controlUrl) return err;
  if (!(err instanceof ServiceUnreachableError)) return err;
  return new Error(
    `${err.message}
The control plane at ${new URL(controlUrl).origin} says it signs in against ${issuerUrl}, and this machine cannot reach it. That address was published by the control plane, not read from your configuration - so point control_url at an environment whose identity provider you can reach, or set issuer_url in ~/.granthiaai/config.json to override it.`
  );
}

// src/commands/logout.ts
async function logoutCommand() {
  await clearCredentials();
  await forgetTenantInternal();
  console.log("Logged out. Background sync is disabled until you log in again.");
}

// src/commands/status.ts
import { readFile as readFile10 } from "fs/promises";

// src/shared-install.ts
import { access, mkdir as mkdir4, readFile as readFile4, readdir as readdir2, rename as rename3, rm as rm3, writeFile as writeFile4 } from "fs/promises";
import { join as join4, relative, sep } from "path";

// src/runtime-archive.ts
import { copyFile, readdir, rename as rename2, rm as rm2, symlink } from "fs/promises";
import { execFile } from "child_process";
import { join as join3 } from "path";
import { promisify } from "util";

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/external.js
var external_exports = {};
__export(external_exports, {
  $brand: () => $brand,
  $input: () => $input,
  $output: () => $output,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  TimePrecision: () => TimePrecision,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCompileAsyncError: () => ZodCompileAsyncError,
  ZodCompileUnsupportedError: () => ZodCompileUnsupportedError,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRealError: () => ZodRealError,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default2,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base642,
  base64url: () => base64url3,
  bigint: () => bigint2,
  boolean: () => boolean2,
  catch: () => _catch2,
  check: () => check,
  cidrv4: () => cidrv42,
  cidrv6: () => cidrv62,
  clone: () => clone,
  codec: () => codec,
  coerce: () => coerce_exports,
  compile: () => compile,
  config: () => config,
  core: () => core_exports2,
  creditCard: () => creditCard2,
  cuid: () => cuid3,
  cuid2: () => cuid22,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date2,
  decode: () => decode2,
  decodeAsync: () => decodeAsync2,
  deepPartial: () => deepPartial,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e1642,
  email: () => email2,
  emoji: () => emoji2,
  encode: () => encode2,
  encodeAsync: () => encodeAsync2,
  endsWith: () => _endsWith,
  enum: () => _enum2,
  exactOptional: () => exactOptional,
  file: () => file,
  flattenError: () => flattenError,
  float32: () => float32,
  float64: () => float64,
  formatError: () => formatError,
  fromJSONSchema: () => fromJSONSchema,
  function: () => _function,
  getDiscriminatedOption: () => getDiscriminatedOption,
  getErrorMap: () => getErrorMap,
  globalRegistry: () => globalRegistry,
  gt: () => _gt,
  gte: () => _gte,
  guid: () => guid2,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban2,
  includes: () => _includes,
  input: () => input,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv42,
  ipv6: () => ipv62,
  iso: () => iso_exports,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid2,
  lazy: () => lazy,
  length: () => _length,
  literal: () => literal,
  locales: () => zod_locales_exports,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  lowercase: () => _lowercase,
  lt: () => _lt,
  lte: () => _lte,
  mac: () => mac2,
  map: () => map,
  maxLength: () => _maxLength,
  maxSize: () => _maxSize,
  memoizer: () => memoizer,
  meta: () => meta2,
  mime: () => _mime,
  minLength: () => _minLength,
  minSize: () => _minSize,
  multipleOf: () => _multipleOf,
  nan: () => nan,
  nanoid: () => nanoid2,
  nativeEnum: () => nativeEnum,
  negative: () => _negative,
  never: () => never,
  nonnegative: () => _nonnegative,
  nonoptional: () => nonoptional,
  nonpositive: () => _nonpositive,
  normalize: () => _normalize,
  null: () => _null3,
  nullable: () => nullable,
  nullish: () => nullish2,
  number: () => number2,
  object: () => object,
  optional: () => optional,
  output: () => output,
  overwrite: () => _overwrite,
  parse: () => parse2,
  parseAsync: () => parseAsync2,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  positive: () => _positive,
  prefault: () => prefault,
  preprocess: () => preprocess,
  prettifyError: () => prettifyError,
  promise: () => promise,
  properties: () => _properties,
  property: () => _property,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  regex: () => _regex,
  regexes: () => regexes_exports,
  registry: () => registry,
  safeDecode: () => safeDecode2,
  safeDecodeAsync: () => safeDecodeAsync2,
  safeEncode: () => safeEncode2,
  safeEncodeAsync: () => safeEncodeAsync2,
  safeParse: () => safeParse2,
  safeParseAsync: () => safeParseAsync2,
  set: () => set,
  setErrorMap: () => setErrorMap,
  size: () => _size,
  slugify: () => _slugify,
  startsWith: () => _startsWith,
  strictObject: () => strictObject,
  string: () => string2,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  toJSONSchema: () => toJSONSchema,
  toLowerCase: () => _toLowerCase,
  toUpperCase: () => _toUpperCase,
  toZod: () => toZod,
  transform: () => transform,
  treeifyError: () => treeifyError,
  trim: () => _trim,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid2,
  undefined: () => _undefined3,
  union: () => union,
  unknown: () => unknown,
  uppercase: () => _uppercase,
  url: () => url,
  util: () => util_exports,
  uuid: () => uuid2,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  validate: () => validate,
  validateAsync: () => validateAsync,
  void: () => _void2,
  withParser: () => withParser,
  xid: () => xid2,
  xor: () => xor
});

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/index.js
var core_exports2 = {};
__export(core_exports2, {
  $ZodAny: () => $ZodAny,
  $ZodArray: () => $ZodArray,
  $ZodAsyncError: () => $ZodAsyncError,
  $ZodBase64: () => $ZodBase64,
  $ZodBase64URL: () => $ZodBase64URL,
  $ZodBigInt: () => $ZodBigInt,
  $ZodBigIntFormat: () => $ZodBigIntFormat,
  $ZodBoolean: () => $ZodBoolean,
  $ZodCIDRv4: () => $ZodCIDRv4,
  $ZodCIDRv6: () => $ZodCIDRv6,
  $ZodCUID: () => $ZodCUID,
  $ZodCUID2: () => $ZodCUID2,
  $ZodCatch: () => $ZodCatch,
  $ZodCheck: () => $ZodCheck,
  $ZodCheckBigIntFormat: () => $ZodCheckBigIntFormat,
  $ZodCheckEndsWith: () => $ZodCheckEndsWith,
  $ZodCheckGreaterThan: () => $ZodCheckGreaterThan,
  $ZodCheckIncludes: () => $ZodCheckIncludes,
  $ZodCheckLengthEquals: () => $ZodCheckLengthEquals,
  $ZodCheckLessThan: () => $ZodCheckLessThan,
  $ZodCheckLowerCase: () => $ZodCheckLowerCase,
  $ZodCheckMaxLength: () => $ZodCheckMaxLength,
  $ZodCheckMaxSize: () => $ZodCheckMaxSize,
  $ZodCheckMimeType: () => $ZodCheckMimeType,
  $ZodCheckMinLength: () => $ZodCheckMinLength,
  $ZodCheckMinSize: () => $ZodCheckMinSize,
  $ZodCheckMultipleOf: () => $ZodCheckMultipleOf,
  $ZodCheckNumberFormat: () => $ZodCheckNumberFormat,
  $ZodCheckOverwrite: () => $ZodCheckOverwrite,
  $ZodCheckProperties: () => $ZodCheckProperties,
  $ZodCheckProperty: () => $ZodCheckProperty,
  $ZodCheckRegex: () => $ZodCheckRegex,
  $ZodCheckSizeEquals: () => $ZodCheckSizeEquals,
  $ZodCheckStartsWith: () => $ZodCheckStartsWith,
  $ZodCheckStringFormat: () => $ZodCheckStringFormat,
  $ZodCheckUpperCase: () => $ZodCheckUpperCase,
  $ZodCodec: () => $ZodCodec,
  $ZodCreditCard: () => $ZodCreditCard,
  $ZodCustom: () => $ZodCustom,
  $ZodCustomStringFormat: () => $ZodCustomStringFormat,
  $ZodCyclicError: () => $ZodCyclicError,
  $ZodDate: () => $ZodDate,
  $ZodDefault: () => $ZodDefault,
  $ZodDiscriminatedUnion: () => $ZodDiscriminatedUnion,
  $ZodE164: () => $ZodE164,
  $ZodEmail: () => $ZodEmail,
  $ZodEmoji: () => $ZodEmoji,
  $ZodEncodeError: () => $ZodEncodeError,
  $ZodEnum: () => $ZodEnum,
  $ZodError: () => $ZodError,
  $ZodExactOptional: () => $ZodExactOptional,
  $ZodFile: () => $ZodFile,
  $ZodFunction: () => $ZodFunction,
  $ZodGUID: () => $ZodGUID,
  $ZodIBAN: () => $ZodIBAN,
  $ZodIPv4: () => $ZodIPv4,
  $ZodIPv6: () => $ZodIPv6,
  $ZodISODate: () => $ZodISODate,
  $ZodISODateTime: () => $ZodISODateTime,
  $ZodISODuration: () => $ZodISODuration,
  $ZodISOTime: () => $ZodISOTime,
  $ZodIntersection: () => $ZodIntersection,
  $ZodJWT: () => $ZodJWT,
  $ZodKSUID: () => $ZodKSUID,
  $ZodLazy: () => $ZodLazy,
  $ZodLiteral: () => $ZodLiteral,
  $ZodMAC: () => $ZodMAC,
  $ZodMap: () => $ZodMap,
  $ZodNaN: () => $ZodNaN,
  $ZodNanoID: () => $ZodNanoID,
  $ZodNever: () => $ZodNever,
  $ZodNonOptional: () => $ZodNonOptional,
  $ZodNull: () => $ZodNull,
  $ZodNullable: () => $ZodNullable,
  $ZodNumber: () => $ZodNumber,
  $ZodNumberFormat: () => $ZodNumberFormat,
  $ZodObject: () => $ZodObject,
  $ZodObjectJIT: () => $ZodObjectJIT,
  $ZodOptional: () => $ZodOptional,
  $ZodPipe: () => $ZodPipe,
  $ZodPrefault: () => $ZodPrefault,
  $ZodPreprocess: () => $ZodPreprocess,
  $ZodPromise: () => $ZodPromise,
  $ZodReadonly: () => $ZodReadonly,
  $ZodRealError: () => $ZodRealError,
  $ZodRecord: () => $ZodRecord,
  $ZodRegistry: () => $ZodRegistry,
  $ZodSet: () => $ZodSet,
  $ZodString: () => $ZodString,
  $ZodStringFormat: () => $ZodStringFormat,
  $ZodSuccess: () => $ZodSuccess,
  $ZodSymbol: () => $ZodSymbol,
  $ZodTemplateLiteral: () => $ZodTemplateLiteral,
  $ZodTransform: () => $ZodTransform,
  $ZodTuple: () => $ZodTuple,
  $ZodType: () => $ZodType,
  $ZodULID: () => $ZodULID,
  $ZodURL: () => $ZodURL,
  $ZodUUID: () => $ZodUUID,
  $ZodUndefined: () => $ZodUndefined,
  $ZodUnion: () => $ZodUnion,
  $ZodUnknown: () => $ZodUnknown,
  $ZodVoid: () => $ZodVoid,
  $ZodXID: () => $ZodXID,
  $ZodXor: () => $ZodXor,
  $brand: () => $brand,
  $constructor: () => $constructor,
  $input: () => $input,
  $output: () => $output,
  Doc: () => Doc,
  INVALID: () => INVALID,
  JSONSchema: () => json_schema_exports,
  JSONSchemaGenerator: () => JSONSchemaGenerator,
  NEVER: () => NEVER,
  TimePrecision: () => TimePrecision,
  URL_BAD_FORMAT: () => URL_BAD_FORMAT,
  URL_UNPARSEABLE: () => URL_UNPARSEABLE,
  ZodCompileAsyncError: () => ZodCompileAsyncError,
  ZodCompileUnsupportedError: () => ZodCompileUnsupportedError,
  _any: () => _any,
  _array: () => _array,
  _base64: () => _base64,
  _base64url: () => _base64url,
  _bigint: () => _bigint,
  _boolean: () => _boolean,
  _catch: () => _catch,
  _check: () => _check,
  _cidrv4: () => _cidrv4,
  _cidrv6: () => _cidrv6,
  _coercedBigint: () => _coercedBigint,
  _coercedBoolean: () => _coercedBoolean,
  _coercedDate: () => _coercedDate,
  _coercedNumber: () => _coercedNumber,
  _coercedString: () => _coercedString,
  _creditCard: () => _creditCard,
  _cuid: () => _cuid,
  _cuid2: () => _cuid2,
  _custom: () => _custom,
  _date: () => _date,
  _decode: () => _decode,
  _decodeAsync: () => _decodeAsync,
  _default: () => _default,
  _discriminatedUnion: () => _discriminatedUnion,
  _e164: () => _e164,
  _email: () => _email,
  _emoji: () => _emoji2,
  _encode: () => _encode,
  _encodeAsync: () => _encodeAsync,
  _endsWith: () => _endsWith,
  _enum: () => _enum,
  _file: () => _file,
  _float32: () => _float32,
  _float64: () => _float64,
  _gt: () => _gt,
  _gte: () => _gte,
  _guid: () => _guid,
  _iban: () => _iban,
  _includes: () => _includes,
  _int: () => _int,
  _int32: () => _int32,
  _int64: () => _int64,
  _intersection: () => _intersection,
  _ipv4: () => _ipv4,
  _ipv6: () => _ipv6,
  _isoDate: () => _isoDate,
  _isoDateTime: () => _isoDateTime,
  _isoDuration: () => _isoDuration,
  _isoTime: () => _isoTime,
  _jwt: () => _jwt,
  _ksuid: () => _ksuid,
  _lazy: () => _lazy,
  _length: () => _length,
  _literal: () => _literal,
  _lowercase: () => _lowercase,
  _lt: () => _lt,
  _lte: () => _lte,
  _mac: () => _mac,
  _map: () => _map,
  _max: () => _lte,
  _maxLength: () => _maxLength,
  _maxSize: () => _maxSize,
  _mime: () => _mime,
  _min: () => _gte,
  _minLength: () => _minLength,
  _minSize: () => _minSize,
  _multipleOf: () => _multipleOf,
  _nan: () => _nan,
  _nanoid: () => _nanoid,
  _nativeEnum: () => _nativeEnum,
  _negative: () => _negative,
  _never: () => _never,
  _nonnegative: () => _nonnegative,
  _nonoptional: () => _nonoptional,
  _nonpositive: () => _nonpositive,
  _normalize: () => _normalize,
  _null: () => _null2,
  _nullable: () => _nullable,
  _number: () => _number,
  _optional: () => _optional,
  _overwrite: () => _overwrite,
  _parse: () => _parse,
  _parseAsync: () => _parseAsync,
  _pipe: () => _pipe,
  _positive: () => _positive,
  _promise: () => _promise,
  _properties: () => _properties,
  _property: () => _property,
  _readonly: () => _readonly,
  _record: () => _record,
  _refine: () => _refine,
  _regex: () => _regex,
  _safeDecode: () => _safeDecode,
  _safeDecodeAsync: () => _safeDecodeAsync,
  _safeEncode: () => _safeEncode,
  _safeEncodeAsync: () => _safeEncodeAsync,
  _safeParse: () => _safeParse,
  _safeParseAsync: () => _safeParseAsync,
  _set: () => _set,
  _size: () => _size,
  _slugify: () => _slugify,
  _startsWith: () => _startsWith,
  _string: () => _string,
  _stringFormat: () => _stringFormat,
  _stringbool: () => _stringbool,
  _success: () => _success,
  _superRefine: () => _superRefine,
  _symbol: () => _symbol,
  _templateLiteral: () => _templateLiteral,
  _toLowerCase: () => _toLowerCase,
  _toUpperCase: () => _toUpperCase,
  _transform: () => _transform,
  _trim: () => _trim,
  _tuple: () => _tuple,
  _uint32: () => _uint32,
  _uint64: () => _uint64,
  _ulid: () => _ulid,
  _undefined: () => _undefined2,
  _union: () => _union,
  _unknown: () => _unknown,
  _uppercase: () => _uppercase,
  _url: () => _url,
  _uuid: () => _uuid,
  _uuidv4: () => _uuidv4,
  _uuidv6: () => _uuidv6,
  _uuidv7: () => _uuidv7,
  _void: () => _void,
  _xid: () => _xid,
  _xor: () => _xor,
  base64Charset: () => base64Charset,
  base64urlCharset: () => base64urlCharset,
  canParseURL: () => canParseURL,
  clone: () => clone,
  compile: () => compile,
  compileFn: () => compileFn,
  config: () => config,
  createStandardJSONSchemaMethod: () => createStandardJSONSchemaMethod,
  createToJSONSchemaMethod: () => createToJSONSchemaMethod,
  decode: () => decode,
  decodeAsync: () => decodeAsync,
  describe: () => describe,
  encode: () => encode,
  encodeAsync: () => encodeAsync,
  extractDefs: () => extractDefs,
  finalize: () => finalize,
  flattenError: () => flattenError,
  formatError: () => formatError,
  getDiscriminatedOption: () => getDiscriminatedOption,
  globalConfig: () => globalConfig,
  globalRegistry: () => globalRegistry,
  handleUnrepresentable: () => handleUnrepresentable,
  initializeContext: () => initializeContext,
  isBackEdge: () => isBackEdge,
  isRecursiveSchema: () => isRecursiveSchema,
  isValidBase64: () => isValidBase64,
  isValidBase64URL: () => isValidBase64URL,
  isValidCIDRv6: () => isValidCIDRv6,
  isValidCreditCard: () => isValidCreditCard,
  isValidIBAN: () => isValidIBAN,
  isValidIPv6: () => isValidIPv6,
  isValidJWT: () => isValidJWT,
  locales: () => zod_locales_exports,
  memoizer: () => memoizer,
  mergeValues: () => mergeValues,
  meta: () => meta,
  parse: () => parse,
  parseAsync: () => parseAsync,
  parseURLObject: () => parseURLObject,
  prettifyError: () => prettifyError,
  process: () => processSchema,
  processSchema: () => processSchema,
  regexes: () => regexes_exports,
  registry: () => registry,
  safeDecode: () => safeDecode,
  safeDecodeAsync: () => safeDecodeAsync,
  safeEncode: () => safeEncode,
  safeEncodeAsync: () => safeEncodeAsync,
  safeParse: () => safeParse,
  safeParseAsync: () => safeParseAsync,
  standardProps: () => standardProps,
  stripTabAndNewline: () => stripTabAndNewline,
  toDotPath: () => toDotPath,
  toJSONSchema: () => toJSONSchema,
  toZod: () => toZod,
  treeifyError: () => treeifyError,
  urlHostnameOk: () => urlHostnameOk,
  urlProtocolOk: () => urlProtocolOk,
  util: () => util_exports,
  validate: () => validate,
  validateAsync: () => validateAsync,
  validateURL: () => validateURL,
  version: () => version,
  withParser: () => withParser
});

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  CONSTANT_CATCH: () => CONSTANT_CATCH,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  attachSchema: () => attachSchema,
  base64ToUint8Array: () => base64ToUint8Array,
  base64urlToUint8Array: () => base64urlToUint8Array,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  cloneDef: () => cloneDef,
  codePointLength: () => codePointLength,
  constantCatch: () => constantCatch,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  defineLazyInternal: () => defineLazyInternal,
  derived: () => derived,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  explicitlyAborted: () => explicitlyAborted,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  hexToUint8Array: () => hexToUint8Array,
  hide: () => hide,
  installLazyProp: () => installLazyProp,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  members: () => members,
  merge: () => merge,
  mergeDefs: () => mergeDefs,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  objectClone: () => objectClone,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  own: () => own,
  parsedType: () => parsedType,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  rawShape: () => rawShape,
  required: () => required,
  safeExtend: () => safeExtend,
  shallowClone: () => shallowClone,
  sizeCaps: () => sizeCaps,
  slugify: () => slugify,
  stringifyPrimitive: () => stringifyPrimitive,
  toZod: () => toZod,
  uint8ArrayToBase64: () => uint8ArrayToBase64,
  uint8ArrayToBase64url: () => uint8ArrayToBase64url,
  uint8ArrayToHex: () => uint8ArrayToHex,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function toZod() {
  return (schema) => schema;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error("Unexpected value in exhaustive check");
}
function assert(_) {
}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
var Cached = class {
  constructor(getter) {
    this._getter = getter;
    this._value = void 0;
  }
  get value() {
    const getter = this._getter;
    if (getter !== void 0) {
      this._value = getter();
      this._getter = void 0;
    }
    return this._value;
  }
};
function cached(getter) {
  return new Cached(getter);
}
function nullish(input2) {
  return input2 === null || input2 === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object2, key, getter) {
  let value = void 0;
  Object.defineProperty(object2, key, {
    get() {
      if (value === EVALUATING) {
        return void 0;
      }
      if (value === void 0) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
function objectClone(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function cloneDef(schema) {
  return mergeDefs(schema._zod.def);
}
function getElementAtPath(obj, path) {
  if (!path)
    return obj;
  return path.reduce((acc, key) => acc?.[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str = "";
  for (let i = 0; i < length; i++) {
    str += chars[Math.floor(Math.random() * chars.length)];
  }
  return str;
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input2) {
  return input2.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === void 0)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return "promise";
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return "map";
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return "set";
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return "date";
      }
      if (typeof File !== "undefined" && data instanceof File) {
        return "file";
      }
      return "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
};
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      target ?? (target = getter());
      return Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      target ?? (target = getter());
      return Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      target ?? (target = getter());
      return Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      target ?? (target = getter());
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      target ?? (target = getter());
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      target ?? (target = getter());
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      target ?? (target = getter());
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class2, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class2 && ((value, key) => selected && !selected.has(key) ? value : new Class2({ type: "optional", innerType: value })));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class2, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => (
    // overwrite with non-optional
    selected && !selected.has(key) ? value : new Class2({ type: "nonoptional", innerType: value })
  ));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a3;
    (_a3 = iss).path ?? (_a3.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a3;
  for (let i = start; i < issues.length; i++) {
    (_a3 = issues[i]).schema ?? (_a3.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config2) {
  var _a3;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a3 = iss).schema ?? (_a3.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
function getSizableOrigin(input2) {
  if (input2 instanceof Set)
    return "set";
  if (input2 instanceof Map)
    return "map";
  if (input2 instanceof File)
    return "file";
  return "unknown";
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0; i < units - 1; i++) {
    if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input2) {
  if (Array.isArray(input2))
    return "array";
  if (typeof input2 === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input2, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input: input2,
      inst
    };
  }
  return { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => {
    return Number.isNaN(Number.parseInt(k, 10));
  }).map((el) => el[1]);
}
function base64ToUint8Array(base643) {
  const binaryString = atob(base643);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}
function uint8ArrayToBase64(bytes) {
  let binaryString = "";
  for (let i = 0; i < bytes.length; i++) {
    binaryString += String.fromCharCode(bytes[i]);
  }
  return btoa(binaryString);
}
function base64urlToUint8Array(base64url4) {
  const base643 = base64url4.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - base643.length % 4) % 4);
  return base64ToUint8Array(base643 + padding);
}
function uint8ArrayToBase64url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function hexToUint8Array(hex3) {
  const cleanHex = hex3.replace(/^0x/, "");
  if (cleanHex.length % 2 !== 0) {
    throw new Error("Invalid hex string length");
  }
  const bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2) {
    bytes[i / 2] = Number.parseInt(cleanHex.slice(i, i + 2), 16);
  }
  return bytes;
}
function uint8ArrayToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var Class = class {
  constructor(..._args) {
  }
};
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? void 0 : proto;
}
var installing;
var broke = false;
var breaker = {
  configurable: true,
  get() {
    broke = true;
    return void 0;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = void 0;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: void 0 };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a;
var NEVER = /* @__PURE__ */ Object.freeze({
  status: "aborted"
});
var _zodDesc = { value: void 0, enumerable: false };
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer3, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = /* @__PURE__ */ new Set();
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = void 0;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer3(inst, def);
    if (initialized) {
      const own2 = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own2;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own2;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto2 = _.prototype;
    for (const k in proto2) {
      if (!Object.prototype.hasOwnProperty.call(proto2, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto2[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = void 0;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = /* @__PURE__ */ Symbol("zod_brand");
var $ZodAsyncError = class extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
};
var $ZodEncodeError = class extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
};
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
var _issuesDesc = { value: void 0, enumerable: false };
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = void 0;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, void 0, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error2.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error3, path = []) => {
    for (const issue2 of error3.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, [...path, ...issue2.path]));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      } else {
        const fullpath = [...path, ...issue2.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue2));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue2));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node2 = curr[el];
            if (terminal) {
              node2._errors.push(mapper(issue2));
            }
            curr = node2;
            i++;
          }
        }
      }
    }
  };
  processError(error2);
  return fieldErrors;
}
function treeifyError(error2, mapper = (issue2) => issue2.message) {
  const result = { errors: [] };
  const processError = (error3, path = []) => {
    var _a3;
    for (const issue2 of error3.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, [...path, ...issue2.path]));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      } else {
        const fullpath = [...path, ...issue2.path];
        if (fullpath.length === 0) {
          result.errors.push(mapper(issue2));
          continue;
        }
        let curr = result;
        let i = 0;
        while (i < fullpath.length) {
          const el = fullpath[i];
          const terminal = i === fullpath.length - 1;
          if (typeof el === "string") {
            curr.properties ?? (curr.properties = {});
            if (!Object.prototype.hasOwnProperty.call(curr.properties, el)) {
              Object.defineProperty(curr.properties, el, {
                value: { errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            curr = curr.properties[el];
          } else {
            curr.items ?? (curr.items = []);
            (_a3 = curr.items)[el] ?? (_a3[el] = { errors: [] });
            curr = curr.items[el];
          }
          if (terminal) {
            curr.errors.push(mapper(issue2));
          }
          i++;
        }
      }
    }
  };
  processError(error2);
  return result;
}
function toDotPath(_path) {
  const segs = [];
  const path = _path.map((seg) => typeof seg === "object" ? seg.key : seg);
  for (const seg of path) {
    if (typeof seg === "number")
      segs.push(`[${seg}]`);
    else if (typeof seg === "symbol")
      segs.push(`[${JSON.stringify(String(seg))}]`);
    else if (/[^\w$]/.test(seg))
      segs.push(`[${JSON.stringify(seg)}]`);
    else {
      if (segs.length)
        segs.push(".");
      segs.push(seg);
    }
  }
  return segs.join("");
}
function prettifyError(error2) {
  const lines2 = [];
  const issues = [...error2.issues].sort((a, b) => (a.path ?? []).length - (b.path ?? []).length);
  for (const issue2 of issues) {
    lines2.push(`\u2716 ${issue2.message}`);
    if (issue2.path?.length)
      lines2.push(`  \u2192 at ${toDotPath(issue2.path)}`);
  }
  return lines2.join("\n");
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError();
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var parse = /* @__PURE__ */ _parse($ZodRealError);
var _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var parseAsync = /* @__PURE__ */ _parseAsync($ZodRealError);
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
function failure(Err, issues, ctx) {
  let error2;
  return {
    success: false,
    get error() {
      if (!error2) {
        error2 = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = void 0;
        ctx = void 0;
      }
      return error2;
    },
    set error(e) {
      error2 = e;
      issues = void 0;
      ctx = void 0;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = ((schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== void 0) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === void 0)
      return false;
  }
  return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
var _encode = (_Err) => {
  const parse4 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse4(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var encode = /* @__PURE__ */ _encode($ZodRealError);
var _decode = (_Err) => {
  const parse4 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse4(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var decode = /* @__PURE__ */ _decode($ZodRealError);
var _encodeAsync = (_Err) => {
  const parseAsync3 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync3(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var encodeAsync = /* @__PURE__ */ _encodeAsync($ZodRealError);
var _decodeAsync = (_Err) => {
  const parseAsync3 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync3(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var decodeAsync = /* @__PURE__ */ _decodeAsync($ZodRealError);
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var safeEncode = /* @__PURE__ */ _safeEncode($ZodRealError);
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var safeDecode = /* @__PURE__ */ _safeDecode($ZodRealError);
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync($ZodRealError);
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync($ZodRealError);

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/regexes.js
var regexes_exports = {};
__export(regexes_exports, {
  anyString: () => anyString,
  base64: () => base64,
  base64url: () => base64url2,
  bigint: () => bigint,
  boolean: () => boolean,
  browserEmail: () => browserEmail,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  creditCard: () => creditCard,
  cuid: () => cuid,
  cuid2: () => cuid2,
  currencyCode: () => currencyCode,
  date: () => date,
  datetime: () => datetime,
  domain: () => domain,
  duration: () => duration,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  extendedDuration: () => extendedDuration,
  guid: () => guid,
  hex: () => hex,
  hostname: () => hostname,
  html5Email: () => html5Email,
  httpProtocol: () => httpProtocol,
  iban: () => iban,
  idnEmail: () => idnEmail,
  integer: () => integer,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  ksuid: () => ksuid,
  lowercase: () => lowercase,
  mac: () => mac,
  md5_base64: () => md5_base64,
  md5_base64url: () => md5_base64url,
  md5_hex: () => md5_hex,
  nanoid: () => nanoid,
  nanoidOfLength: () => nanoidOfLength,
  null: () => _null,
  number: () => number,
  rfc5322Email: () => rfc5322Email,
  sha1_base64: () => sha1_base64,
  sha1_base64url: () => sha1_base64url,
  sha1_hex: () => sha1_hex,
  sha256_base64: () => sha256_base64,
  sha256_base64url: () => sha256_base64url,
  sha256_hex: () => sha256_hex,
  sha384_base64: () => sha384_base64,
  sha384_base64url: () => sha384_base64url,
  sha384_hex: () => sha384_hex,
  sha512_base64: () => sha512_base64,
  sha512_base64url: () => sha512_base64url,
  sha512_hex: () => sha512_hex,
  string: () => string,
  time: () => time,
  ulid: () => ulid,
  undefined: () => _undefined,
  unicodeEmail: () => unicodeEmail,
  uppercase: () => uppercase,
  uuid: () => uuid,
  uuid4: () => uuid4,
  uuid6: () => uuid6,
  uuid7: () => uuid7,
  xid: () => xid
});
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version2) => {
  if (!version2)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var uuid4 = /* @__PURE__ */ uuid(4);
var uuid6 = /* @__PURE__ */ uuid(6);
var uuid7 = /* @__PURE__ */ uuid(7);
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
var unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
var idnEmail = unicodeEmail;
var browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var mac = (delimiter) => {
  const escapedDelim = escapeRegex(delimiter ?? ":");
  return new RegExp(`^(?:[0-9A-F]{2}${escapedDelim}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${escapedDelim}){5}[0-9a-f]{2}$`);
};
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url2 = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var hostname = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/;
var domain = /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var creditCard = /^\d(?:[ -]?\d){11,18}$/;
var currencyCode = /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/;
var iban = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var bigint = /^-?\d+n?$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var _undefined = /^undefined$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;
var hex = /^[0-9a-fA-F]*$/;
function fixedBase64(bodyLength, padding) {
  return new RegExp(`^[A-Za-z0-9+/]{${bodyLength}}${padding}$`);
}
function fixedBase64url(length) {
  return new RegExp(`^[A-Za-z0-9_-]{${length}}$`);
}
var md5_hex = /^[0-9a-fA-F]{32}$/;
var md5_base64 = /* @__PURE__ */ fixedBase64(22, "==");
var md5_base64url = /* @__PURE__ */ fixedBase64url(22);
var sha1_hex = /^[0-9a-fA-F]{40}$/;
var sha1_base64 = /* @__PURE__ */ fixedBase64(27, "=");
var sha1_base64url = /* @__PURE__ */ fixedBase64url(27);
var sha256_hex = /^[0-9a-fA-F]{64}$/;
var sha256_base64 = /* @__PURE__ */ fixedBase64(43, "=");
var sha256_base64url = /* @__PURE__ */ fixedBase64url(43);
var sha384_hex = /^[0-9a-fA-F]{96}$/;
var sha384_base64 = /* @__PURE__ */ fixedBase64(64, "");
var sha384_base64url = /* @__PURE__ */ fixedBase64url(64);
var sha512_hex = /^[0-9a-fA-F]{128}$/;
var sha512_base64 = /* @__PURE__ */ fixedBase64(86, "==");
var sha512_base64url = /* @__PURE__ */ fixedBase64url(86);

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a3;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a3 = inst._zod).onattach ?? (_a3.onattach = []);
});
var _whenHasSize = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.size !== void 0;
};
var _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.length !== void 0;
};
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      def.value !== BigInt(0) && payload.value % def.value === BigInt(0)
    ) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    if (isInt) {
      if (!Number.isInteger(input2)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input: input2,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input2)) {
        if (input2 > 0) {
          payload.issues.push({
            input: input2,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input: input2,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input2 < minimum) {
      payload.issues.push({
        origin: "number",
        input: input2,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input2 > maximum) {
      payload.issues.push({
        origin: "number",
        input: input2,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckBigIntFormat = /* @__PURE__ */ $constructor("$ZodCheckBigIntFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  const [minimum, maximum] = BIGINT_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    if (input2 < minimum) {
      payload.issues.push({
        origin: "bigint",
        input: input2,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input2 > maximum) {
      payload.issues.push({
        origin: "bigint",
        input: input2,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxSize = /* @__PURE__ */ $constructor("$ZodCheckMaxSize", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    const size = input2.size;
    if (size <= def.maximum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input2),
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input: input2,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinSize = /* @__PURE__ */ $constructor("$ZodCheckMinSize", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    const size = input2.size;
    if (size >= def.minimum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input2),
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input: input2,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckSizeEquals = /* @__PURE__ */ $constructor("$ZodCheckSizeEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasSize);
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    const size = input2.size;
    if (size === def.size)
      return;
    const tooBig = size > def.size;
    payload.issues.push({
      origin: getSizableOrigin(input2),
      ...tooBig ? { code: "too_big", maximum: def.size } : { code: "too_small", minimum: def.size },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    const units = input2.length;
    const length = typeof input2 === "string" && units > def.maximum ? codePointLength(input2) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input2);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input: input2,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    const units = input2.length;
    const length = typeof input2 === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input2) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input2);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input: input2,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    const units = input2.length;
    const length = typeof input2 === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input2) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input2);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a3, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a3 = inst._zod).check ?? (_a3.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function handleCheckPropertyResult(result, payload, property) {
  if (result.issues.length) {
    payload.issues.push(...prefixIssues(property, result.issues));
  }
}
var $ZodCheckProperty = /* @__PURE__ */ $constructor("$ZodCheckProperty", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    const result = def.schema._zod.run({
      value: payload.value[def.property],
      issues: []
    }, {});
    if (result instanceof Promise) {
      return result.then((result2) => handleCheckPropertyResult(result2, payload, def.property));
    }
    handleCheckPropertyResult(result, payload, def.property);
    return;
  };
});
var $ZodCheckProperties = /* @__PURE__ */ $constructor("$ZodCheckProperties", (inst, def) => {
  $ZodCheck.init(inst, def);
  hide(inst, Symbol.iterator, function* () {
    yield inst;
  });
  let entries;
  inst._zod.check = (payload) => {
    if (payload.value == null) {
      payload.issues.push({ expected: "object", code: "invalid_type", input: payload.value, inst });
      return void 0;
    }
    entries ?? (entries = Reflect.ownKeys(def.shape).map((key) => [key, def.shape[key]]));
    const input2 = payload.value;
    let proms;
    for (const [key, schema] of entries) {
      const result = schema._zod.run({ value: input2[key], issues: [] }, {});
      if (result instanceof Promise) {
        proms ?? (proms = []);
        proms.push(result.then((result2) => handleCheckPropertyResult(result2, payload, key)));
      } else {
        handleCheckPropertyResult(result, payload, key);
      }
    }
    if (proms)
      return Promise.all(proms).then(() => void 0);
    return void 0;
  };
});
var $ZodCheckMimeType = /* @__PURE__ */ $constructor("$ZodCheckMimeType", (inst, def) => {
  $ZodCheck.init(inst, def);
  const mimeSet = new Set(def.mime);
  inst._zod.check = (payload) => {
    if (mimeSet.has(payload.value.type))
      return;
    payload.issues.push({
      code: "invalid_value",
      values: def.mime,
      input: payload.value.type,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines2 = content.split("\n").filter((x) => x);
    const minIndent = Math.min(...lines2.map((x) => x.length - x.trimStart().length));
    const dedented = lines2.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join("\n")}
};`);
    return factory(...Object.values(this.closed));
  }
};

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a3;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary2) => {
            return handleCanaryResult(canary2, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {
      }
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var URL_BAD_FORMAT = 1;
var URL_UNPARSEABLE = 2;
function canParseURL(input2) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input2);
    new URL(input2);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url2, hostname5) {
  hostname5.lastIndex = 0;
  return hostname5.test(url2.hostname);
}
function urlProtocolOk(url2, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url2.protocol.endsWith(":") ? url2.protocol.slice(0, -1) : url2.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url2 = validateURL(trimmed, def);
      if (url2 === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url2, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url2, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url2.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
});
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodMAC = /* @__PURE__ */ $constructor("$ZodMAC", (inst, def) => {
  def.pattern ?? (def.pattern = mac(def.delimiter));
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base643 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base643.padEnd(Math.ceil(base643.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
var CC_SANITIZE = /[- ]/g;
function isLuhnAlgo(digits) {
  let length = digits.length;
  let bit = 1;
  let sum = 0;
  while (length) {
    const value = digits.charCodeAt(--length) - 48;
    bit ^= 1;
    sum += bit ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][value] : value;
  }
  return sum % 10 === 0;
}
function isValidCreditCard(input2) {
  if (!creditCard.test(input2))
    return false;
  return isLuhnAlgo(input2.replace(CC_SANITIZE, ""));
}
var $ZodCreditCard = /* @__PURE__ */ $constructor("$ZodCreditCard", (inst, def) => {
  def.pattern ?? (def.pattern = creditCard);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidCreditCard(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "credit_card",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isIso7064Mod97(iban3) {
  let remainder = 0;
  const len = iban3.length;
  for (let i = 4; i < len; i++) {
    const code = iban3.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  for (let i = 0; i < 4; i++) {
    const code = iban3.charCodeAt(i);
    remainder = (code >= 65 ? remainder * 100 + (code - 55) : remainder * 10 + (code - 48)) % 97;
  }
  return remainder === 1;
}
function isValidIBAN(input2) {
  if (!iban.test(input2))
    return false;
  return isIso7064Mod97(input2);
}
var $ZodIBAN = /* @__PURE__ */ $constructor("$ZodIBAN", (inst, def) => {
  def.pattern ?? (def.pattern = iban);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidIBAN(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "iban",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCustomStringFormat = /* @__PURE__ */ $constructor("$ZodCustomStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (def.fn(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {
      }
    const input2 = payload.value;
    if (typeof input2 === "number" && !Number.isNaN(input2) && Number.isFinite(input2)) {
      return payload;
    }
    const received = typeof input2 === "number" ? Number.isNaN(input2) ? "NaN" : !Number.isFinite(input2) ? String(input2) : void 0 : void 0;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input: input2,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {
      }
    const input2 = payload.value;
    if (typeof input2 === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodBigInt = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = bigint;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = BigInt(payload.value);
      } catch (_) {
      }
    if (typeof payload.value === "bigint")
      return payload;
    payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodBigIntFormat = /* @__PURE__ */ $constructor("$ZodBigIntFormat", (inst, def) => {
  $ZodCheckBigIntFormat.init(inst, def);
  $ZodBigInt.init(inst, def);
});
var $ZodSymbol = /* @__PURE__ */ $constructor("$ZodSymbol", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input2 = payload.value;
    if (typeof input2 === "symbol")
      return payload;
    payload.issues.push({
      expected: "symbol",
      code: "invalid_type",
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodUndefined = /* @__PURE__ */ $constructor("$ZodUndefined", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _undefined;
  inst._zod.values = /* @__PURE__ */ new Set([void 0]);
  inst._zod.parse = (payload, _ctx) => {
    const input2 = payload.value;
    if (typeof input2 === "undefined")
      return payload;
    payload.issues.push({
      expected: "undefined",
      code: "invalid_type",
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = /* @__PURE__ */ new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input2 = payload.value;
    if (input2 === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodAny = /* @__PURE__ */ $constructor("$ZodAny", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodVoid = /* @__PURE__ */ $constructor("$ZodVoid", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input2 = payload.value;
    if (typeof input2 === "undefined")
      return payload;
    payload.issues.push({
      expected: "void",
      code: "invalid_type",
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodDate = /* @__PURE__ */ $constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) {
      try {
        payload.value = new Date(payload.value);
      } catch (_err) {
      }
    }
    const input2 = payload.value;
    const isDate = input2 instanceof Date;
    const isValidDate = isDate && !Number.isNaN(input2.getTime());
    if (isValidDate)
      return payload;
    payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input: input2,
      ...isDate ? { received: "Invalid Date" } : {},
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse4 = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse4(payload, ctx);
  };
}
var arraySize = (input2) => Array.isArray(input2) ? input2.length : -1;
var mapSize = (input2) => input2 instanceof Map ? input2.size : -1;
var setSize = (input2) => input2 instanceof Set ? input2.size : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input2 = payload.value;
    if (!Array.isArray(input2)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input: input2,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, Array(input2.length), ctx) : Array(input2.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0; i < input2.length; i++) {
      const item = input2[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input2, optin, optout) {
  const isPresent = key in input2;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== void 0 && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === void 0) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
    }
    return;
  }
  if (result.value === void 0) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = void 0;
    }
  } else {
    final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input2, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input2) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input2[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input2, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input2, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input: input2,
      inst,
      // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, /* @__PURE__ */ new Set());
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== void 0)
          propValues[key].add(void 0);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input2 = payload.value;
    if (!isObject2(input2)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input: input2,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input2[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input2, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input2, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input2, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo2 = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo: memo2, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = /* @__PURE__ */ Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo2 ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== void 0;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input2 = payload.value;
    if (!isObject2(input2)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input: input2,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input2, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return void 0;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleUnionResults(results2, payload, inst, ctx);
    });
  };
});
function handleExclusiveUnionResults(results, final, inst, ctx) {
  const matches = [];
  for (let i = 0; i < results.length; i++) {
    if (results[i].issues.length === 0)
      matches.push(i);
  }
  if (matches.length === 1) {
    final.value = results[matches[0]].value;
    return final;
  }
  if (matches.length === 0) {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
    });
  } else {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: [],
      inclusive: false,
      matches
    });
  }
  return final;
}
var $ZodXor = /* @__PURE__ */ $constructor("$ZodXor", (inst, def) => {
  $ZodUnion.init(inst, def);
  def.inclusive = false;
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        results.push(result);
      }
    }
    if (!async)
      return handleExclusiveUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleExclusiveUnionResults(results2, payload, inst, ctx);
    });
  };
});
function getDiscriminatedOption(union2, value) {
  const internals = union2._zod;
  let map2 = internals.bag.optionsMap;
  if (!map2) {
    map2 = discriminatorMap(internals.def);
    internals.bag.optionsMap = map2;
  }
  const option = map2.get(value);
  if (option === null)
    throw new Error(`Ambiguous discriminator value "${String(value)}"`);
  return option;
}
function discriminatorMap(def) {
  const map2 = /* @__PURE__ */ new Map();
  for (const option of def.options) {
    const values = option._zod.propValues?.[def.discriminator];
    if (!values || values.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values) {
      if (map2.has(value)) {
        if (value !== void 0)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map2.set(value, null);
      } else {
        map2.set(value, option);
      }
    }
  }
  return map2;
}
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if (pv[zod.def.discriminator]?.has(void 0))
        undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          assignProp(propValues, k, /* @__PURE__ */ new Set());
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1)
      propValues[zod.def.discriminator]?.delete(void 0);
    return propValues;
  });
  def.options.forEach((option, i) => {
    const propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input2 = payload.value;
    if (!isObject(input2)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input: input2,
        inst
      });
      return payload;
    }
    const value = input2?.[def.discriminator];
    const opt = disc.value.get(value);
    if (opt && (value !== void 0 || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value2) => disc.value.get(value2) !== null),
      input: input2,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input2 = payload.value;
    const left = def.left._zod.run({ value: input2, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input2, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left2, right2]) => {
        return handleIntersectionResults(payload, left2, right2);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = /* @__PURE__ */ new Map();
  let unrecIssue;
  const keyIssues = /* @__PURE__ */ new Map();
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input2 = payload.value;
    if (!Array.isArray(input2)) {
      payload.issues.push({
        input: input2,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, [], ctx) : [];
    const proms = [];
    const optinStart = getTupleOptStart(items, "optin");
    const optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input2.length < optinStart) {
        payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: true,
          input: input2,
          inst,
          origin: "array"
        });
        return payload;
      }
      if (input2.length > items.length) {
        payload.issues.push({
          code: "too_big",
          maximum: items.length,
          inclusive: true,
          input: input2,
          inst,
          origin: "array"
        });
      }
    }
    const itemResults = new Array(items.length);
    const abortEarly = def.rest ? ctx?.abortEarly : void 0;
    let itemAborted = false;
    for (let i = 0; i < items.length; i++) {
      const r = items[i]._zod.run({ value: input2[i], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((rr) => {
          itemResults[i] = rr;
        }));
      } else {
        itemResults[i] = r;
        if (abortEarly && !itemAborted && r.issues.length)
          itemAborted = aborted(r);
      }
    }
    if (def.rest && !itemAborted) {
      let i = items.length - 1;
      const rest = input2.slice(items.length);
      let seen = payload.issues.length;
      for (const el of rest) {
        if (abortEarly && payload.issues.length !== seen) {
          if (aborted(payload, seen))
            break;
          seen = payload.issues.length;
        }
        i++;
        const result = def.rest._zod.run({ value: el, issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((r) => handleTupleResult(r, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input2, optoutStart));
    }
    return handleTupleResults(itemResults, payload, items, input2, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1; i >= 0; i--) {
    const omittable = key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional";
    if (!omittable)
      return i + 1;
  }
  return 0;
}
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input2, optoutStart) {
  for (let i = 0; i < items.length; i++) {
    const r = itemResults[i];
    const isPresent = i < input2.length;
    if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
      final.value.length = i;
      break;
    }
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }
  for (let i = final.value.length - 1; i >= input2.length; i--) {
    if (items[i]._zod.optout === "optional" && final.value[i] === void 0) {
      final.value.length = i;
    } else {
      break;
    }
  }
  return final;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input2 = payload.value;
    if (!isPlainObject(input2)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input: input2,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = /* @__PURE__ */ new Set();
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input2[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result2) => {
              if (result2.issues.length) {
                payload.issues.push(...prefixIssues(key, result2.issues));
              }
              payload.value[outKey] = result2.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input2) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input2[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input: input2,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input2)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input2, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input2[key];
          } else if (values) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input2[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => {
            if (result2.issues.length) {
              payload.issues.push(...prefixIssues(key, result2.issues));
            }
            payload.value[outKey] = result2.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input: input2,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodMap = /* @__PURE__ */ $constructor("$ZodMap", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input2 = payload.value;
    if (!(input2 instanceof Map)) {
      payload.issues.push({
        expected: "map",
        code: "invalid_type",
        input: input2,
        inst
      });
      return payload;
    }
    const proms = [];
    payload.value = memo2 ? memo2.alloc(inst, payload, /* @__PURE__ */ new Map(), ctx) : /* @__PURE__ */ new Map();
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const [key, value] of input2) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
      const valueResult = def.valueType._zod.run({ value, issues: [] }, ctx);
      if (keyResult instanceof Promise || valueResult instanceof Promise) {
        proms.push(Promise.all([keyResult, valueResult]).then(([keyResult2, valueResult2]) => {
          handleMapResult(keyResult2, valueResult2, payload, key, input2, inst, ctx);
        }));
      } else {
        handleMapResult(keyResult, valueResult, payload, key, input2, inst, ctx);
      }
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, mapSize);
});
function handleMapResult(keyResult, valueResult, final, key, input2, inst, ctx) {
  if (keyResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, keyResult.issues));
    } else {
      final.issues.push({
        code: "invalid_key",
        origin: "map",
        input: input2,
        inst,
        issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  if (valueResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, valueResult.issues));
    } else {
      final.issues.push({
        origin: "map",
        code: "invalid_element",
        input: input2,
        inst,
        key,
        issues: valueResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  final.value.set(keyResult.value, valueResult.value);
}
var $ZodSet = /* @__PURE__ */ $constructor("$ZodSet", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input2 = payload.value;
    if (!(input2 instanceof Set)) {
      payload.issues.push({
        input: input2,
        inst,
        expected: "set",
        code: "invalid_type"
      });
      return payload;
    }
    const proms = [];
    payload.value = memo2 ? memo2.alloc(inst, payload, /* @__PURE__ */ new Set(), ctx) : /* @__PURE__ */ new Set();
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const item of input2) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      const result = def.valueType._zod.run({ value: item, issues: [] }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleSetResult(result2, payload)));
      } else
        handleSetResult(result, payload);
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
  capSize(inst, setSize);
});
function handleSetResult(result, final) {
  if (result.issues.length) {
    final.issues.push(...result.issues);
  }
  final.value.add(result.value);
}
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input2 = payload.value;
    if (valuesSet.has(input2)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input2 = payload.value;
    if (values.has(input2)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodFile = /* @__PURE__ */ $constructor("$ZodFile", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input2 = payload.value;
    if (input2 instanceof File)
      return payload;
    payload.issues.push({
      expected: "file",
      code: "invalid_type",
      input: input2,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output2 = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output2.then((output3) => {
        payload.value = output3;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? void 0 : result.value;
  return payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values = zod.def.innerType._zod.values;
    return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result2) => handleOptionalResult(payload, result2));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleDefaultResult(result2, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === void 0) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleNonOptionalResult(result2, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === void 0) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodSuccess = /* @__PURE__ */ $constructor("$ZodSuccess", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError("ZodSuccess");
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => {
        payload.value = result2.issues.length === 0;
        return payload;
      });
    }
    payload.value = result.issues.length === 0;
    return payload;
  };
});
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleCatchResult(payload, result2, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodNaN = /* @__PURE__ */ $constructor("$ZodNaN", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "number" || !Number.isNaN(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "nan",
        code: "invalid_type"
      });
      return payload;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right2) => handlePipeResult(right2, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left2) => handlePipeResult(left2, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodCodec = /* @__PURE__ */ $constructor("$ZodCodec", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    const direction = ctx.direction || "forward";
    if (direction === "forward") {
      const left = def.in._zod.run(payload, ctx);
      if (left instanceof Promise) {
        return left.then((left2) => handleCodecAResult(left2, def, ctx));
      }
      return handleCodecAResult(left, def, ctx);
    } else {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right2) => handleCodecAResult(right2, def, ctx));
      }
      return handleCodecAResult(right, def, ctx);
    }
  };
});
function handleCodecAResult(result, def, ctx) {
  if (result.issues.length) {
    result.aborted = true;
    return result;
  }
  const direction = ctx.direction || "forward";
  if (direction === "forward") {
    const transformed = def.transform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.out, ctx));
    }
    return handleCodecTxResult(result, transformed, def.out, ctx);
  } else {
    const transformed = def.reverseTransform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.in, ctx));
    }
    return handleCodecTxResult(result, transformed, def.in, ctx);
  }
}
function handleCodecTxResult(left, value, nextSchema, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return nextSchema._zod.run({ value, issues: left.issues }, ctx);
}
var $ZodPreprocess = /* @__PURE__ */ $constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
});
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
function leafPattern(schema) {
  const def = schema._zod.def;
  let pattern = def.pattern;
  let isInt = !!def.format?.includes("int");
  let minimum;
  let maximum;
  for (const ch of def.checks ?? []) {
    const d = ch._zod.def;
    if (d.pattern)
      pattern = d.pattern;
    isInt || (isInt = !!d.format?.includes("int"));
    const lo = d.minimum ?? d.length;
    const hi = d.maximum ?? d.length;
    if (lo !== void 0 && (minimum === void 0 || lo > minimum))
      minimum = lo;
    if (hi !== void 0 && (maximum === void 0 || hi < maximum))
      maximum = hi;
  }
  if (pattern)
    return pattern.source;
  if (minimum !== void 0 && maximum !== void 0 && minimum > maximum)
    return "(?!)";
  if (minimum !== void 0 || maximum !== void 0)
    return string({ minimum, maximum }).source;
  const own2 = schema._zod.pattern;
  return (isInt && own2 === number ? integer : own2)?.source;
}
function partPattern(schema) {
  const def = schema._zod.def;
  const own2 = schema._zod.pattern?.source;
  const inner = def.innerType ?? schema._zod.innerType;
  if (inner) {
    const before = inner._zod.pattern?.source;
    const after = partPattern(inner);
    if (own2 && before && after && after !== before) {
      return own2.replace(cleanRegex(before), () => cleanRegex(after));
    }
    return own2;
  }
  if (def.options) {
    const sources = def.options.map(partPattern);
    if (sources.every(Boolean))
      return `^(${sources.map((s) => cleanRegex(s)).join("|")})$`;
  }
  return leafPattern(schema);
}
var $ZodTemplateLiteral = /* @__PURE__ */ $constructor("$ZodTemplateLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const regexParts = [];
  for (const part of def.parts) {
    if (typeof part === "object" && part !== null) {
      const source = partPattern(part);
      if (!source) {
        throw new Error(`Invalid template literal part, no pattern found: ${[...part._zod.traits].shift()}`);
      }
      regexParts.push(cleanRegex(source));
    } else if (part === null || primitiveTypes.has(typeof part)) {
      regexParts.push(escapeRegex(`${part}`));
    } else {
      throw new Error(`Invalid template literal part: ${part}`);
    }
  }
  inst._zod.pattern = new RegExp(`^${regexParts.join("")}$`);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "string") {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "string",
        code: "invalid_type"
      });
      return payload;
    }
    inst._zod.pattern.lastIndex = 0;
    if (!inst._zod.pattern.test(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        code: "invalid_format",
        format: def.format ?? "template_literal",
        pattern: inst._zod.pattern.source
      });
      return payload;
    }
    return payload;
  };
});
var $ZodFunction = /* @__PURE__ */ $constructor("$ZodFunction", (inst, def) => {
  $ZodType.init(inst, def);
  Object.defineProperty(inst, "_def", { value: def });
  inst._zod.def = def;
  inst.implement = (func) => {
    if (typeof func !== "function") {
      throw new Error("implement() must be called with a function");
    }
    return Object.defineProperty(function(...args) {
      const parsedArgs = inst._def.input ? parse(inst._def.input, args) : args;
      const result = Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return parse(inst._def.output, result);
      }
      return result;
    }, "_zod", { value: inst._zod, enumerable: false });
  };
  inst.implementAsync = (func) => {
    if (typeof func !== "function") {
      throw new Error("implementAsync() must be called with a function");
    }
    return Object.defineProperty(async function(...args) {
      const parsedArgs = inst._def.input ? await parseAsync(inst._def.input, args) : args;
      const result = await Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return await parseAsync(inst._def.output, result);
      }
      return result;
    }, "_zod", { value: inst._zod, enumerable: false });
  };
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "function") {
      payload.issues.push({
        code: "invalid_type",
        expected: "function",
        input: payload.value,
        inst
      });
      return payload;
    }
    const hasPromiseOutput = inst._def.output && inst._def.output._zod.def.type === "promise";
    if (hasPromiseOutput) {
      payload.value = inst.implementAsync(payload.value);
    } else {
      payload.value = inst.implement(payload.value);
    }
    return payload;
  };
  inst.input = (...args) => {
    const F = inst.constructor;
    if (Array.isArray(args[0])) {
      return new F({
        type: "function",
        input: new $ZodTuple({
          type: "tuple",
          items: args[0],
          rest: args[1]
        }),
        output: inst._def.output
      });
    }
    return new F({
      type: "function",
      input: args[0],
      output: inst._def.output
    });
  };
  inst.output = (output2) => {
    const F = inst.constructor;
    return new F({
      type: "function",
      input: inst._def.input,
      output: output2
    });
  };
  return inst;
});
var $ZodPromise = /* @__PURE__ */ $constructor("$ZodPromise", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    return Promise.resolve(payload.value).then((inner) => def.innerType._zod.run({ value: inner, issues: [] }, ctx));
  };
});
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazyInternal(inst, "pattern", (zod) => zod.innerType?._zod?.pattern);
  defineLazyInternal(inst, "propValues", (zod) => zod.innerType?._zod?.propValues);
  defineLazyInternal(inst, "optin", (zod) => zod.innerType?._zod?.optin ?? void 0);
  defineLazyInternal(inst, "optout", (zod) => zod.innerType?._zod?.optout ?? void 0);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input2 = payload.value;
    const r = def.fn(input2);
    if (r instanceof Promise) {
      return r.then((r2) => handleRefineResult(r2, payload, input2, inst));
    }
    handleRefineResult(r, payload, input2, inst);
    return;
  };
});
function handleRefineResult(result, payload, input2, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input: input2,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
};
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap();
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
function isRecursive(inst, stack, resolve2) {
  const cached2 = recursive.get(inst);
  if (cached2 !== void 0)
    return cached2 ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check2 = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack, resolve2);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve2) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge2 = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge2(raw ? shape(raw, true) : ASSUMED);
      check2(def.catchall);
      break;
    }
    case "array":
      check2(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check2(el);
      check2(def.rest);
      break;
    case "record":
    case "map":
      check2(def.keyType);
      check2(def.valueType);
      break;
    case "set":
      check2(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check2(el);
      break;
    case "intersection":
      check2(def.left);
      check2(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check2(def.innerType);
      break;
    case "pipe":
      check2(def.in);
      check2(def.out);
      break;
    case "function":
      check2(def.input);
      check2(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const inner = def._cachedInner ?? (resolve2 ? inst._zod.innerType : void 0);
      merge2(inner ? isRecursive(inner, stack, false) : ASSUMED);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      kind;
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check2(value);
        else if (Array.isArray(value))
          for (const el of value)
            check2(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function isRecursiveSchema(inst) {
  return isRecursive(inst, /* @__PURE__ */ new Set(), true) !== NONE;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = /* @__PURE__ */ new WeakMap();
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
var handoff;
var open2 = [];
var memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = void 0;
    const entry = { value: empty, issues: null };
    bucket.set(payload.value, entry);
    open2.push(entry);
    return empty;
  },
  guard(inst) {
    var _a3;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError();
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a3;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === void 0) {
          const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input2 = payload.value;
        if (!isRef(input2))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input2);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open2.length;
        const result = base(payload, ctx);
        handoff = void 0;
        const entry = open2.length > depth ? open2.pop() : void 0;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry)
              entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry)
          entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}

// drop-zod-locales:zod-locales
var zod_locales_exports = {};

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a2;
var $output = /* @__PURE__ */ Symbol("ZodOutput");
var $input = /* @__PURE__ */ Symbol("ZodInput");
var $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    const meta3 = _meta[0];
    this._map.set(schema, meta3);
    if (meta3 && typeof meta3 === "object" && "id" in meta3) {
      this._idmap.set(meta3.id, schema);
    }
    return this;
  }
  clear() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
    return this;
  }
  remove(schema) {
    const meta3 = this._map.get(schema);
    if (meta3 && typeof meta3 === "object" && "id" in meta3) {
      this._idmap.delete(meta3.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : void 0;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/compile.js
var INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var FALLBACK_FLAG = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var ZodCompileAsyncError = class extends Error {
  constructor(message = "z.compile does not support async refinements, transforms, or checks") {
    super(message);
    this.name = "ZodCompileAsyncError";
  }
};
var ZodCompileUnsupportedError = class extends Error {
  constructor(feature, islandable = true) {
    super(`z.compile does not support ${feature}; this schema must use the runtime parser`);
    this.name = "ZodCompileUnsupportedError";
    this.islandable = islandable;
  }
};
function compileValidator(schema, parser) {
  try {
    return compileFn(schema, { assertOnly: true });
  } catch {
    return parser;
  }
}
function compile(schema, options) {
  try {
    const parser = compileFn(schema);
    const clone2 = withParser(schema, parser);
    clone2._zod.bag.validator = compileValidator(schema, parser);
    return clone2;
  } catch (err) {
    if (options?.strict)
      throw err;
    return schema;
  }
}
function withParser(schema, parser) {
  if (isRecursiveSchema(schema)) {
    throw new ZodCompileUnsupportedError("a schema whose subtree contains a reference cycle");
  }
  const clone2 = clone(schema);
  const liveRun = schema._zod.run;
  const originalRun = liveRun.__originalRun ?? liveRun;
  const wrapped = (payload, ctx) => {
    if (ctx?.async || ctx?.direction === "backward" || ctx?.skipChecks || ctx?.[FALLBACK_FLAG]) {
      return originalRun(payload, ctx);
    }
    if (ctx && isBackEdge(ctx, payload.value)) {
      return originalRun(payload, ctx);
    }
    const out = parser(payload.value);
    if (out !== INVALID) {
      payload.value = out;
      return payload;
    }
    if (ctx)
      ctx[FALLBACK_FLAG] = true;
    return originalRun(payload, ctx);
  };
  wrapped.__originalRun = originalRun;
  clone2._zod.bag.fallbackRun = originalRun;
  clone2._zod.bag.validator = parser;
  clone2._zod.run = wrapped;
  if (!liveRun.__originalRun)
    installCompiledUserMethods(clone2, schema, parser);
  return clone2;
}
function installCompiledUserMethods(target, source, parser) {
  const targetAny = target;
  const sourceAny = source;
  if (typeof sourceAny.safeParse === "function") {
    const originalSafeParse = sourceAny.safeParse;
    targetAny.safeParse = (data, params) => {
      const out = parser(data);
      if (out !== INVALID) {
        return { success: true, data: out };
      }
      return originalSafeParse(data, params);
    };
  }
  if (typeof sourceAny.parse === "function") {
    const originalParse = sourceAny.parse;
    targetAny.parse = (data, params) => {
      const out = parser(data);
      if (out !== INVALID) {
        return out;
      }
      return originalParse(data, params);
    };
  }
}
function compileFn(schema, options) {
  let recursive2 = true;
  try {
    recursive2 = isRecursiveSchema(schema);
  } catch {
  }
  if (recursive2) {
    throw new ZodCompileUnsupportedError("a schema whose subtree contains a reference cycle");
  }
  const ctx = {
    constants: /* @__PURE__ */ new Map(),
    constantCounter: 0,
    varCounter: 0,
    definite: true
  };
  const doc = new Doc(["input"]);
  const outputAccessor = generateCheck(doc, ctx, schema, "input", !options?.assertOnly);
  doc.write(outputAccessor === null ? `return true;` : `return ${outputAccessor};`);
  const constantNames = ["INVALID", ...ctx.constants.keys()];
  const constantValues = [INVALID, ...ctx.constants.values()];
  const code = doc.content.join("\n");
  const fullCode = options?.debug ? constantNames.length > 0 ? `// Constants: ${constantNames.join(", ")}
${code}` : code : "";
  const F = Function;
  const factoryCode = `return (input) => {
${code}
}`;
  let fn;
  try {
    const factory = new F(...constantNames, factoryCode);
    fn = factory(...constantValues);
  } catch (err) {
    throw new ZodCompileUnsupportedError(`this schema (generated code failed to evaluate: ${err.message})`);
  }
  if (options?.debug) {
    fn.code = fullCode;
  }
  fn.definite = ctx.definite;
  return fn;
}
function addConstant(ctx, value) {
  for (const [name2, v] of ctx.constants) {
    if (v === value)
      return name2;
  }
  const name = `c${ctx.constantCounter++}`;
  ctx.constants.set(name, value);
  return name;
}
function addUserConstant(ctx, fn) {
  ctx.definite = false;
  return addConstant(ctx, fn);
}
function newVar(ctx) {
  return `v${ctx.varCounter++}`;
}
function runtimeRun(schema, value) {
  const result = schema._zod.run({ value, issues: [] }, {});
  if (result && typeof result.then === "function")
    return INVALID;
  const r = result;
  return r.issues.length === 0 ? r.value : INVALID;
}
function compileChild(doc, ctx, schema, accessor, needsValue = true) {
  const contentLen = doc.content.length;
  const constantCount = ctx.constants.size;
  const constantCounter = ctx.constantCounter;
  const varCounter = ctx.varCounter;
  try {
    return generateCheck(doc, ctx, schema, accessor, needsValue);
  } catch (err) {
    if (!(err instanceof ZodCompileUnsupportedError) || !err.islandable)
      throw err;
    doc.content.length = contentLen;
    if (ctx.constants.size > constantCount) {
      const trailing = Array.from(ctx.constants.keys()).slice(constantCount);
      for (const k of trailing)
        ctx.constants.delete(k);
    }
    ctx.constantCounter = constantCounter;
    ctx.varCounter = varCounter;
    return emitRuntimeIsland(doc, ctx, schema, accessor);
  }
}
function emitRuntimeIsland(doc, ctx, schema, accessor) {
  ctx.definite = false;
  const schemaConst = addConstant(ctx, schema);
  const runConst = addConstant(ctx, runtimeRun);
  const outVar = newVar(ctx);
  doc.write(`const ${outVar} = ${runConst}(${schemaConst}, ${accessor});`);
  doc.write(`if (${outVar} === INVALID) return INVALID;`);
  return outVar;
}
var WHEN_DEFAULTED_CHECKS = /* @__PURE__ */ new Set([
  "max_size",
  "min_size",
  "size_equals",
  "max_length",
  "min_length",
  "length_equals"
]);
function generateChecks(doc, ctx, schema, accessor) {
  const schemaChecks = schema._zod.def.checks;
  if (!schemaChecks || schemaChecks.length === 0)
    return accessor;
  let currentAccessor = accessor;
  for (const check2 of schemaChecks) {
    const def = check2._zod.def;
    if (def.when && !WHEN_DEFAULTED_CHECKS.has(def.check)) {
      throw new ZodCompileUnsupportedError(`check with a custom "when" condition`);
    }
    switch (def.check) {
      case "greater_than":
        generateGreaterThanCheck(doc, ctx, def, currentAccessor);
        break;
      case "less_than":
        generateLessThanCheck(doc, ctx, def, currentAccessor);
        break;
      case "multiple_of":
        generateMultipleOfCheck(doc, ctx, def, currentAccessor);
        break;
      case "number_format":
        generateNumberFormatCheck(doc, def, currentAccessor);
        break;
      case "min_length": {
        const min = numericOperand(def.minimum, "min_length");
        const len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length >= ${min} && ${currentAccessor}.length < ${def.minimum * 2}`);
        doc.write(`if (${len} < ${min}) return INVALID;`);
        break;
      }
      case "max_length": {
        const max = numericOperand(def.maximum, "max_length");
        const len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length > ${max}`);
        doc.write(`if (${len} > ${max}) return INVALID;`);
        break;
      }
      case "length_equals": {
        const exact = numericOperand(def.length, "length_equals");
        const len = codePointLengthVar(doc, ctx, currentAccessor, `${currentAccessor}.length >= ${exact} && ${currentAccessor}.length <= ${def.length * 2}`);
        doc.write(`if (${len} !== ${exact}) return INVALID;`);
        break;
      }
      case "min_size":
        doc.write(`if (${currentAccessor}.size < ${numericOperand(def.minimum, "min_size")}) return INVALID;`);
        break;
      case "max_size":
        doc.write(`if (${currentAccessor}.size > ${numericOperand(def.maximum, "max_size")}) return INVALID;`);
        break;
      case "size_equals":
        doc.write(`if (${currentAccessor}.size !== ${numericOperand(def.size, "size_equals")}) return INVALID;`);
        break;
      case "string_format":
        currentAccessor = generateStringFormatCheck(doc, ctx, def, currentAccessor);
        break;
      case "custom":
        currentAccessor = generateCustomRefineCheck(doc, ctx, check2, currentAccessor);
        break;
      case "bigint_format":
        generateBigIntFormatCheck(doc, def, currentAccessor);
        break;
      case "mime_type":
        generateMimeTypeCheck(doc, ctx, def, currentAccessor);
        break;
      case "property":
        generatePropertyCheck(doc, ctx, def, currentAccessor);
        break;
      case "properties":
        generatePropertiesChecks(doc, ctx, def, currentAccessor);
        break;
      case "overwrite": {
        const newAccessor = newVar(ctx);
        generateOverwriteCheck(doc, ctx, check2, currentAccessor, newAccessor);
        currentAccessor = newAccessor;
        break;
      }
      default: {
        void def;
        throw new ZodCompileUnsupportedError(`check type ${def.check}`);
      }
    }
  }
  return currentAccessor;
}
function codePointLengthVar(doc, ctx, accessor, inDoubt) {
  const cpLen = addConstant(ctx, codePointLength);
  const v = newVar(ctx);
  doc.write(`const ${v} = typeof ${accessor} === "string" && ${inDoubt} ? ${cpLen}(${accessor}) : ${accessor}.length;`);
  return v;
}
function numericOperand(value, label) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new ZodCompileUnsupportedError(`${label} bound of type ${typeof value}`);
  }
  return `${value}`;
}
function comparisonOperand(ctx, value) {
  if (typeof value === "bigint")
    return `${value}n`;
  if (typeof value === "number") {
    if (Number.isNaN(value))
      throw new ZodCompileUnsupportedError("comparison check with NaN bound");
    return `${value}`;
  }
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new ZodCompileUnsupportedError("comparison check with Invalid Date bound");
    }
    return addConstant(ctx, value);
  }
  throw new ZodCompileUnsupportedError(`comparison check bound of type ${typeof value}`);
}
function generateGreaterThanCheck(doc, ctx, def, accessor) {
  const op = def.inclusive ? "<" : "<=";
  doc.write(`if (${accessor} ${op} ${comparisonOperand(ctx, def.value)}) return INVALID;`);
}
function generateLessThanCheck(doc, ctx, def, accessor) {
  const op = def.inclusive ? ">" : ">=";
  doc.write(`if (${accessor} ${op} ${comparisonOperand(ctx, def.value)}) return INVALID;`);
}
function generateMultipleOfCheck(doc, ctx, def, accessor) {
  if (typeof def.value === "bigint") {
    if (def.value === BigInt(0))
      throw new ZodCompileUnsupportedError("multiple_of check with a zero divisor");
    doc.write(`if (${accessor} % ${def.value}n !== 0n) return INVALID;`);
  } else {
    const remainder = addConstant(ctx, floatSafeRemainder);
    doc.write(`if (${remainder}(${accessor}, ${numericOperand(def.value, "multiple_of")}) !== 0) return INVALID;`);
  }
}
function generateNumberFormatCheck(doc, def, accessor) {
  const format = def.format;
  switch (format) {
    case "safeint":
      doc.write(`if (!Number.isSafeInteger(${accessor})) return INVALID;`);
      break;
    case "int32":
      doc.write(`if (!Number.isInteger(${accessor}) || ${accessor} < -2147483648 || ${accessor} > 2147483647) return INVALID;`);
      break;
    case "uint32":
      doc.write(`if (!Number.isInteger(${accessor}) || ${accessor} < 0 || ${accessor} > 4294967295) return INVALID;`);
      break;
    case "float32":
      doc.write(`if (!Number.isFinite(${accessor}) || ${accessor} < -3.4028234663852886e38 || ${accessor} > 3.4028234663852886e38) return INVALID;`);
      break;
    case "float64":
      doc.write(`if (!Number.isFinite(${accessor})) return INVALID;`);
      break;
    default: {
      void format;
      throw new ZodCompileUnsupportedError(`number format ${format}`);
    }
  }
}
function generateBigIntFormatCheck(doc, def, accessor) {
  const format = def.format;
  if (!format)
    return;
  switch (format) {
    case "int64":
      doc.write(`if (${accessor} < -9223372036854775808n || ${accessor} > 9223372036854775807n) return INVALID;`);
      break;
    case "uint64":
      doc.write(`if (${accessor} < 0n || ${accessor} > 18446744073709551615n) return INVALID;`);
      break;
    default: {
      void format;
      throw new ZodCompileUnsupportedError(`bigint format ${format}`);
    }
  }
}
function generateMimeTypeCheck(doc, ctx, def, accessor) {
  const mimeTypes = def.mime;
  if (mimeTypes && mimeTypes.length > 0) {
    const mimeSet = addConstant(ctx, new Set(mimeTypes));
    doc.write(`if (!${mimeSet}.has(${accessor}.type)) return INVALID;`);
  }
}
function generatePropertiesChecks(doc, ctx, def, accessor) {
  if (def.when) {
    throw new ZodCompileUnsupportedError(`check with a custom "when" condition`);
  }
  doc.write(`if (${accessor} == null) return INVALID;`);
  const shape = def.shape;
  for (const key of Reflect.ownKeys(shape)) {
    const keyExpr = typeof key === "symbol" ? addConstant(ctx, key) : esc(key);
    const inputVar = newVar(ctx);
    doc.write(`const ${inputVar} = ${accessor}[${keyExpr}];`);
    compileChild(doc, ctx, shape[key], inputVar, false);
  }
}
function generatePropertyCheck(doc, ctx, def, accessor) {
  const propAccessor = `${accessor}[${JSON.stringify(def.property)}]`;
  generateCheck(doc, ctx, def.schema, propAccessor);
}
function generateOverwriteCheck(doc, ctx, check2, currentAccessor, newAccessor) {
  const tx = check2._zod.def.tx;
  if (!tx) {
    throw new ZodCompileUnsupportedError("overwrite check without a transform function");
  }
  if (isAsyncFunction(tx)) {
    throw new ZodCompileAsyncError("z.compile: async overwrite transforms are not supported");
  }
  const txConst = addConstant(ctx, tx);
  doc.write(`const ${newAccessor} = ${txConst}(${currentAccessor});`);
}
function throwAsync() {
  throw new $ZodAsyncError();
}
function pushIssue(issue2) {
  this.issues.push(issue2);
}
function generateCustomRefineCheck(doc, ctx, check2, accessor) {
  const def = check2._zod.def;
  if (def.fn) {
    if (isAsyncFunction(def.fn)) {
      throw new ZodCompileAsyncError("z.compile: async .refine() predicates are not supported");
    }
    const fnConst = addUserConstant(ctx, def.fn);
    const throwAsyncConst = addConstant(ctx, throwAsync);
    const resVar = newVar(ctx);
    doc.write(`const ${resVar} = ${fnConst}(${accessor});`);
    doc.write(`if (${resVar} instanceof Promise) ${throwAsyncConst}();`);
    doc.write(`if (!${resVar}) return INVALID;`);
    return accessor;
  }
  if (check2._zod.check) {
    if (isAsyncFunction(check2._zod.check)) {
      throw new ZodCompileAsyncError("z.compile: async .superRefine() / check functions are not supported");
    }
    const checkFn = check2._zod.check;
    const helperFn = (value) => {
      const fakePayload = { value, issues: [], addIssue: pushIssue };
      const result = checkFn(fakePayload);
      if (result instanceof Promise)
        throwAsync();
      return fakePayload.issues.length === 0 ? fakePayload.value : INVALID;
    };
    const helperConst = addUserConstant(ctx, helperFn);
    const outVar = newVar(ctx);
    doc.write(`const ${outVar} = ${helperConst}(${accessor});`);
    doc.write(`if (${outVar} === INVALID) return INVALID;`);
    return outVar;
  }
  throw new ZodCompileUnsupportedError("custom check without a predicate or check function");
}
var PATTERN_IS_COMPLETE = /* @__PURE__ */ new Set([
  "cidrv4",
  "cuid",
  "cuid2",
  "date",
  "datetime",
  "duration",
  "e164",
  "email",
  "emoji",
  "ends_with",
  "guid",
  "includes",
  "ipv4",
  "ksuid",
  "lowercase",
  "mac",
  "nanoid",
  "regex",
  "starts_with",
  "time",
  "ulid",
  "uppercase",
  "uuid",
  "xid"
]);
function generateStringFormatCheck(doc, ctx, def, accessor, needsValue = true) {
  const fmt = def.format;
  if (fmt === "base64") {
    const validator = addConstant(ctx, isValidBase64);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "base64url") {
    const validator = addConstant(ctx, isValidBase64URL);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "jwt") {
    const validator = addConstant(ctx, isValidJWT);
    const alg = addConstant(ctx, def.alg ?? null);
    doc.write(`if (!${validator}(${accessor}, ${alg})) return INVALID;`);
    return accessor;
  }
  if (fmt === "ipv6") {
    const validator = addConstant(ctx, isValidIPv6);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "cidrv6") {
    const validator = addConstant(ctx, isValidCIDRv6);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "credit_card") {
    const validator = addConstant(ctx, isValidCreditCard);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (fmt === "iban") {
    const validator = addConstant(ctx, isValidIBAN);
    doc.write(`if (!${validator}(${accessor})) return INVALID;`);
    return accessor;
  }
  const formatDef = def;
  if (fmt === "url" || fmt === "httpurl" || formatDef.normalize || formatDef.hostname !== void 0 || formatDef.protocol !== void 0) {
    const parseConst = addConstant(ctx, validateURL);
    const defConst = addConstant(ctx, def);
    const trimVar = newVar(ctx);
    const urlVar = newVar(ctx);
    doc.write(`const ${trimVar} = ${accessor}.trim();`);
    doc.write(`const ${urlVar} = ${parseConst}(${trimVar}, ${defConst});`);
    doc.write(`if (typeof ${urlVar} === "number") return INVALID;`);
    if (formatDef.hostname !== void 0) {
      const hostnameConst = addConstant(ctx, urlHostnameOk);
      doc.write(`if (!${hostnameConst}(${urlVar}, ${defConst}.hostname)) return INVALID;`);
    }
    if (formatDef.protocol !== void 0) {
      const protocolConst = addConstant(ctx, urlProtocolOk);
      doc.write(`if (!${protocolConst}(${urlVar}, ${defConst}.protocol)) return INVALID;`);
    }
    if (!needsValue)
      return null;
    const outputVar = newVar(ctx);
    const outputExpr = formatDef.normalize ? `${urlVar}.href` : `${addConstant(ctx, stripTabAndNewline)}(${trimVar})`;
    doc.write(`const ${outputVar} = ${outputExpr};`);
    return outputVar;
  }
  const customFn = def.fn;
  if (customFn) {
    if (isAsyncFunction(customFn))
      throw new ZodCompileUnsupportedError(`async string format ${fmt}`);
    const fnConst = addConstant(ctx, customFn);
    doc.write(`if (!${fnConst}(${accessor})) return INVALID;`);
    return accessor;
  }
  if (PATTERN_IS_COMPLETE.has(fmt) && def.pattern) {
    const patternConst = addConstant(ctx, def.pattern);
    doc.write(`${patternConst}.lastIndex = 0;`);
    doc.write(`if (!${patternConst}.test(${accessor})) return INVALID;`);
    return accessor;
  }
  const format = def.format;
  switch (format) {
    case "regex":
      throw new ZodCompileUnsupportedError("regex format without a pattern");
    case "lowercase":
      doc.write(`if (${accessor} !== ${accessor}.toLowerCase()) return INVALID;`);
      break;
    case "uppercase":
      doc.write(`if (${accessor} !== ${accessor}.toUpperCase()) return INVALID;`);
      break;
    case "includes":
      doc.write(`if (!${accessor}.includes(${esc(def.includes)})) return INVALID;`);
      break;
    case "starts_with": {
      const prefix = def.prefix;
      doc.write(`if (${accessor}.slice(0, ${prefix.length}) !== ${esc(prefix)}) return INVALID;`);
      break;
    }
    case "ends_with": {
      const suffix = def.suffix;
      doc.write(`if (${accessor}.slice(-${suffix.length}) !== ${esc(suffix)}) return INVALID;`);
      break;
    }
    default: {
      void format;
      throw new ZodCompileUnsupportedError(`string format ${format}`);
    }
  }
  return accessor;
}
function generateCheck(doc, ctx, schema, accessor, needsValue = true) {
  const def = schema._zod.def;
  const type = def.type;
  if (def.coerce) {
    throw new ZodCompileUnsupportedError(`coercion (z.coerce.${type}())`);
  }
  const buildsValue = needsValue || !!def.checks?.length;
  let typeAccessor;
  switch (type) {
    case "string":
      typeAccessor = generateStringCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "number":
      typeAccessor = generateNumberCheck(doc, schema, accessor);
      break;
    case "boolean":
      typeAccessor = generateBooleanCheck(doc, accessor);
      break;
    case "bigint":
      typeAccessor = generateBigIntCheck(doc, schema, accessor);
      break;
    case "symbol":
      typeAccessor = generateSymbolCheck(doc, accessor);
      break;
    case "undefined":
      typeAccessor = generateUndefinedCheck(doc, accessor);
      break;
    case "null":
      typeAccessor = generateNullCheck(doc, accessor);
      break;
    case "any":
    case "unknown":
      typeAccessor = accessor;
      break;
    case "never":
      doc.write("return INVALID;");
      typeAccessor = accessor;
      break;
    case "void":
      typeAccessor = generateVoidCheck(doc, accessor);
      break;
    case "nan":
      typeAccessor = generateNaNCheck(doc, accessor);
      break;
    case "date":
      typeAccessor = generateDateCheck(doc, accessor);
      break;
    case "object":
      typeAccessor = generateObjectCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "optional":
      typeAccessor = generateOptionalCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "nullable":
      typeAccessor = generateNullableCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "array":
      typeAccessor = generateArrayCheck(doc, ctx, schema, accessor, buildsValue);
      break;
    case "literal":
      typeAccessor = generateLiteralCheck(doc, ctx, schema, accessor);
      break;
    case "enum":
      typeAccessor = generateEnumCheck(doc, ctx, schema, accessor);
      break;
    case "readonly": {
      const innerOut = generateWrapperCheck(doc, ctx, schema, accessor);
      const frozenVar = newVar(ctx);
      doc.write(`const ${frozenVar} = Object.freeze(${innerOut});`);
      typeAccessor = frozenVar;
      break;
    }
    case "success":
      generateWrapperCheck(doc, ctx, schema, accessor);
      typeAccessor = "true";
      break;
    case "default":
    case "prefault":
      typeAccessor = generateDefaultCheck(doc, ctx, schema, accessor);
      break;
    case "nonoptional":
      typeAccessor = generateNonOptionalCheck(doc, ctx, schema, accessor);
      break;
    case "tuple":
      typeAccessor = generateTupleCheck(doc, ctx, schema, accessor);
      break;
    case "union":
      typeAccessor = generateUnionCheck(doc, ctx, schema, accessor);
      break;
    case "intersection":
      typeAccessor = generateIntersectionCheck(doc, ctx, schema, accessor);
      break;
    case "record":
      typeAccessor = generateRecordCheck(doc, ctx, schema, accessor);
      break;
    case "map":
      typeAccessor = generateMapCheck(doc, ctx, schema, accessor);
      break;
    case "set":
      typeAccessor = generateSetCheck(doc, ctx, schema, accessor);
      break;
    case "file":
      typeAccessor = generateFileCheck(doc, accessor);
      break;
    case "template_literal":
      typeAccessor = generateTemplateLiteralCheck(doc, ctx, schema, accessor);
      break;
    case "lazy":
      typeAccessor = generateLazyCheck(doc, ctx, schema, accessor);
      break;
    case "pipe":
      typeAccessor = generatePipeCheck(doc, ctx, schema, accessor);
      break;
    case "custom":
      typeAccessor = generateCustomCheck(doc, ctx, schema, accessor);
      break;
    case "transform":
      typeAccessor = generateTransformCheck(doc, ctx, schema, accessor);
      break;
    case "catch":
      typeAccessor = generateCatchCheck(doc, ctx, schema, accessor);
      break;
    default: {
      void type;
      throw new ZodCompileUnsupportedError(`schema type ${type}`);
    }
  }
  if (typeAccessor === null)
    return null;
  return generateChecks(doc, ctx, schema, typeAccessor);
}
function generateStringCheck(doc, ctx, schema, accessor, needsValue = true) {
  doc.write(`if (typeof ${accessor} !== "string") return INVALID;`);
  const def = schema._zod.def;
  if (def.format === void 0)
    return accessor;
  return generateStringFormatCheck(doc, ctx, def, accessor, needsValue);
}
function generateNumberCheck(doc, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "number" || !Number.isFinite(${accessor})) return INVALID;`);
  const def = schema._zod.def;
  if (def.check === "number_format" && def.format) {
    generateNumberFormatCheck(doc, { format: def.format }, accessor);
  }
  return accessor;
}
function generateBooleanCheck(doc, accessor) {
  doc.write(`if (typeof ${accessor} !== "boolean") return INVALID;`);
  return accessor;
}
function generateBigIntCheck(doc, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "bigint") return INVALID;`);
  const def = schema._zod.def;
  if (def.format) {
    switch (def.format) {
      case "int64":
        doc.write(`if (${accessor} < -9223372036854775808n || ${accessor} > 9223372036854775807n) return INVALID;`);
        break;
      case "uint64":
        doc.write(`if (${accessor} < 0n || ${accessor} > 18446744073709551615n) return INVALID;`);
        break;
    }
  }
  return accessor;
}
function generateSymbolCheck(doc, accessor) {
  doc.write(`if (typeof ${accessor} !== "symbol") return INVALID;`);
  return accessor;
}
function generateUndefinedCheck(doc, accessor) {
  doc.write(`if (${accessor} !== undefined) return INVALID;`);
  return accessor;
}
function generateNullCheck(doc, accessor) {
  doc.write(`if (${accessor} !== null) return INVALID;`);
  return accessor;
}
function generateVoidCheck(doc, accessor) {
  doc.write(`if (${accessor} !== undefined) return INVALID;`);
  return accessor;
}
function generateNaNCheck(doc, accessor) {
  doc.write(`if (typeof ${accessor} !== "number" || !Number.isNaN(${accessor})) return INVALID;`);
  return accessor;
}
function generateDateCheck(doc, accessor) {
  doc.write(`if (!(${accessor} instanceof Date) || Number.isNaN(${accessor}.getTime())) return INVALID;`);
  return accessor;
}
function generateObjectCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;
  doc.write(`if (typeof ${accessor} !== "object" || ${accessor} === null || Array.isArray(${accessor})) return INVALID;`);
  const shape = def.shape;
  const keys = Object.keys(shape);
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  const keyExpr = (k) => typeof k === "symbol" ? addConstant(ctx, k) : esc(k);
  const propKey = (k) => typeof k === "symbol" ? `[${keyExpr(k)}]` : esc(k);
  const propShape = shape;
  if (keys.includes("__proto__")) {
    throw new ZodCompileUnsupportedError('object shape key "__proto__"');
  }
  const propOutputs = /* @__PURE__ */ new Map();
  for (const key of allKeys) {
    const propSchema = propShape[key];
    const kx = keyExpr(key);
    const inputVar = newVar(ctx);
    doc.write(`const ${inputVar} = ${accessor}[${kx}];`);
    if (propSchema._zod.optin !== void 0) {
      const outputVar2 = newVar(ctx);
      doc.write(`let ${outputVar2} = (() => {`);
      doc.indented((d) => {
        const outputAccessor = compileChild(d, ctx, propSchema, inputVar);
        d.write(`return ${outputAccessor};`);
      });
      doc.write(`})();`);
      if (propSchema._zod.optout === "optional") {
        doc.write(`if (${outputVar2} === INVALID) {`);
        doc.indented((d) => {
          d.write(`if (${kx} in ${accessor}) return INVALID;`);
          d.write(`${outputVar2} = undefined;`);
        });
        doc.write(`}`);
      } else {
        doc.write(`if (${outputVar2} === INVALID) return INVALID;`);
      }
      propOutputs.set(key, outputVar2);
    } else {
      if (requiresPresenceCheck(propSchema)) {
        doc.write(`if (!(${kx} in ${accessor})) return INVALID;`);
      }
      const outputAccessor = compileChild(doc, ctx, propSchema, inputVar, buildsValue);
      if (outputAccessor !== null)
        propOutputs.set(key, outputAccessor);
    }
  }
  const catchall = def.catchall;
  let unknownKeysMode = "none";
  if (catchall) {
    const catchallType = catchall._zod.def.type;
    if (catchallType === "never") {
      const condition = keys.map((k) => `k !== ${esc(k)}`).join(" && ") || "true";
      doc.write(`for (const k in ${accessor}) {`);
      doc.indented((d) => {
        d.write(`if (${condition}) return INVALID;`);
      });
      doc.write(`}`);
    } else if ((catchallType === "unknown" || catchallType === "any") && !catchall._zod.def.checks?.length) {
      unknownKeysMode = "passthrough";
    } else {
      unknownKeysMode = "schema";
    }
  }
  const outputVar = newVar(ctx);
  const hasConditionalKeys = allKeys.some((k) => mayOmitUndefined(propShape[k]) || dropsWhenAbsent(propShape[k]));
  if (!buildsValue) {
    if (unknownKeysMode === "schema") {
      const knownSet = keys.length > 0 ? addConstant(ctx, new Set(keys)) : null;
      doc.write(`for (const k in ${accessor}) {`);
      doc.indented((d) => {
        d.write(`if (k === "__proto__") continue;`);
        if (knownSet)
          d.write(`if (${knownSet}.has(k)) continue;`);
        const valVar = newVar(ctx);
        d.write(`const ${valVar} = ${accessor}[k];`);
        compileChild(d, ctx, catchall, valVar, false);
      });
      doc.write(`}`);
    }
    return null;
  }
  if (!hasConditionalKeys) {
    const propLiterals = allKeys.map((k) => `${propKey(k)}: ${propOutputs.get(k)}`).join(", ");
    doc.write(`const ${outputVar} = { ${propLiterals} };`);
  } else {
    doc.write(`const ${outputVar} = {};`);
    for (const k of allKeys) {
      const kx = keyExpr(k);
      const out = propOutputs.get(k);
      if (dropsWhenAbsent(propShape[k])) {
        doc.write(`if (${kx} in ${accessor}) ${outputVar}[${kx}] = ${out};`);
      } else if (mayOmitUndefined(propShape[k])) {
        doc.write(`if (${out} !== undefined || ${kx} in ${accessor}) ${outputVar}[${kx}] = ${out};`);
      } else {
        doc.write(`${outputVar}[${kx}] = ${out};`);
      }
    }
  }
  if (unknownKeysMode !== "none") {
    const knownSet = keys.length > 0 ? addConstant(ctx, new Set(keys)) : null;
    doc.write(`for (const k in ${accessor}) {`);
    doc.indented((d) => {
      d.write(`if (k === "__proto__") continue;`);
      if (knownSet)
        d.write(`if (${knownSet}.has(k)) continue;`);
      if (unknownKeysMode === "passthrough") {
        d.write(`${outputVar}[k] = ${accessor}[k];`);
      } else {
        const valVar = newVar(ctx);
        d.write(`const ${valVar} = ${accessor}[k];`);
        const catchallOut = compileChild(d, ctx, catchall, valVar);
        d.write(`${outputVar}[k] = ${catchallOut};`);
      }
    });
    doc.write(`}`);
  }
  return outputVar;
}
function generateOptionalCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;
  if (isExactOptional(schema)) {
    return generateCheck(doc, ctx, def.innerType, accessor, buildsValue);
  }
  if (def.innerType._zod.optin === "defaulted") {
    const outputVar2 = newVar(ctx);
    const branchVar = newVar(ctx);
    doc.write(`let ${outputVar2};`);
    doc.write(`if (${accessor} === undefined) {`);
    doc.indented((d) => {
      d.write(`const ${branchVar} = (() => {`);
      d.indented((d2) => {
        const innerOutput = generateCheck(d2, ctx, def.innerType, accessor);
        d2.write(`return ${innerOutput};`);
      });
      d.write(`})();`);
      d.write(`if (${branchVar} !== INVALID) ${outputVar2} = ${branchVar};`);
    });
    doc.write(`} else {`);
    doc.indented((d) => {
      const innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar2} = ${innerOutput};`);
    });
    doc.write(`}`);
    return outputVar2;
  }
  const outputVar = buildsValue ? newVar(ctx) : null;
  if (outputVar)
    doc.write(`let ${outputVar};`);
  doc.write(`if (${accessor} !== undefined) {`);
  doc.indented((d) => {
    const innerOutput = generateCheck(d, ctx, def.innerType, accessor, buildsValue);
    if (outputVar && innerOutput !== null)
      d.write(`${outputVar} = ${innerOutput};`);
  });
  doc.write(`}`);
  return outputVar;
}
function isExactOptional(schema) {
  return schema._zod.traits?.has("$ZodExactOptional") === true;
}
function requiresPresenceCheck(schema) {
  return schema._zod.optin === void 0 && fastPathAcceptsAbsence(schema);
}
function fastPathAcceptsAbsence(schema) {
  if (schema._zod.def.coerce)
    return true;
  const def = schema._zod.def;
  switch (def.type) {
    case "any":
    case "unknown":
    case "undefined":
    case "void":
    case "default":
    case "prefault":
    case "transform":
    case "custom":
    case "lazy":
      return true;
    case "string":
    case "number":
    case "boolean":
    case "bigint":
    case "symbol":
    case "null":
    case "never":
    case "nan":
    case "date":
    case "object":
    case "array":
    case "tuple":
    case "record":
    case "map":
    case "set":
    case "file":
    case "template_literal":
      return false;
    case "nonoptional":
      return def.innerType ? fastPathAcceptsAbsence(def.innerType) : false;
    case "literal":
      return !!def.values?.includes(void 0);
    case "enum":
      return !!schema._zod.values?.has(void 0);
    case "optional":
    case "nullable":
    case "readonly":
    case "success":
      return def.innerType ? fastPathAcceptsAbsence(def.innerType) : true;
    case "catch":
      return true;
    case "union":
      return def.options ? def.options.some(fastPathAcceptsAbsence) : true;
    case "intersection":
      if (!def.left || !def.right)
        return true;
      return fastPathAcceptsAbsence(def.left) && fastPathAcceptsAbsence(def.right);
    case "pipe":
      return def.in ? fastPathAcceptsAbsence(def.in) : true;
    default:
      return true;
  }
}
function dropsWhenAbsent(schema) {
  return schema._zod.optin === "optional" && schema._zod.optout === "optional";
}
function mayOmitUndefined(schema) {
  return (schema._zod.optin !== "defaulted" || schema._zod.optout === "optional") && mayOutputUndefined(schema);
}
function mayOutputUndefined(schema) {
  const def = schema._zod.def;
  switch (def.type) {
    case "string":
    case "number":
    case "boolean":
    case "bigint":
    case "symbol":
    case "null":
    case "nan":
    case "date":
    case "object":
    case "array":
    case "tuple":
    case "record":
    case "map":
    case "set":
    case "file":
    case "template_literal":
    case "never":
    case "success":
      return false;
    case "literal":
      return !!def.values?.includes(void 0);
    case "enum":
      return !!schema._zod.values?.has(void 0);
    case "optional":
      return true;
    case "nullable":
    case "readonly":
    case "nonoptional":
      return def.innerType ? mayOutputUndefined(def.innerType) : true;
    case "union":
      return def.options ? def.options.some(mayOutputUndefined) : true;
    case "intersection":
      return !def.left || !def.right || mayOutputUndefined(def.left) || mayOutputUndefined(def.right);
    case "pipe":
      return def.out ? mayOutputUndefined(def.out) : true;
    default:
      return true;
  }
}
function generateNullableCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;
  const outputVar = buildsValue ? newVar(ctx) : null;
  if (outputVar)
    doc.write(`let ${outputVar} = null;`);
  doc.write(`if (${accessor} !== null) {`);
  doc.indented((d) => {
    const innerOutput = generateCheck(d, ctx, def.innerType, accessor, buildsValue);
    if (outputVar && innerOutput !== null)
      d.write(`${outputVar} = ${innerOutput};`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateSizeGate(doc, schema, size) {
  for (const [max, check2] of sizeCaps(schema._zod.def.checks)) {
    doc.write(`if (${size} > ${numericOperand(max, check2._zod.def.check)}) return INVALID;`);
  }
}
function generateArrayCheck(doc, ctx, schema, accessor, buildsValue = true) {
  const def = schema._zod.def;
  doc.write(`if (!Array.isArray(${accessor})) return INVALID;`);
  generateSizeGate(doc, schema, `${accessor}.length`);
  const outputVar = buildsValue ? newVar(ctx) : null;
  const iVar = newVar(ctx);
  const elemVar = newVar(ctx);
  if (outputVar)
    doc.write(`const ${outputVar} = new Array(${accessor}.length);`);
  doc.write(`for (let ${iVar} = 0; ${iVar} < ${accessor}.length; ${iVar}++) {`);
  doc.indented((d) => {
    d.write(`const ${elemVar} = ${accessor}[${iVar}];`);
    const elemOutput = compileChild(d, ctx, def.element, elemVar, buildsValue);
    if (outputVar && elemOutput !== null)
      d.write(`${outputVar}[${iVar}] = ${elemOutput};`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateLiteralCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const values = def.values;
  if (values.length !== 1) {
    const literalSet = addConstant(ctx, new Set(values));
    doc.write(`if (!${literalSet}.has(${accessor})) return INVALID;`);
    return accessor;
  }
  const value = values[0];
  if (typeof value === "number" && Number.isNaN(value)) {
    const literalSet = addConstant(ctx, new Set(values));
    doc.write(`if (!${literalSet}.has(${accessor})) return INVALID;`);
    return accessor;
  }
  if (typeof value === "string") {
    doc.write(`if (${accessor} !== ${esc(value)}) return INVALID;`);
  } else if (typeof value === "number" || typeof value === "boolean") {
    doc.write(`if (${accessor} !== ${value}) return INVALID;`);
  } else if (value === null) {
    doc.write(`if (${accessor} !== null) return INVALID;`);
  } else if (value === void 0) {
    doc.write(`if (${accessor} !== undefined) return INVALID;`);
  } else if (typeof value === "bigint") {
    doc.write(`if (${accessor} !== ${value}n) return INVALID;`);
  } else {
    throw new ZodCompileUnsupportedError(`literal type ${typeof value}`);
  }
  return accessor;
}
function generateEnumCheck(doc, ctx, schema, accessor) {
  const values = schema._zod.values;
  if (!values) {
    throw new ZodCompileUnsupportedError("enum schema without enumerated values");
  }
  const enumSet = addConstant(ctx, values);
  doc.write(`if (!${enumSet}.has(${accessor})) return INVALID;`);
  return accessor;
}
function generateWrapperCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  return generateCheck(doc, ctx, def.innerType, accessor);
}
function generateDefaultCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const descriptor = Object.getOwnPropertyDescriptor(schema._zod.def, "defaultValue");
  const defaultGetter = descriptor ? () => schema._zod.def.defaultValue : void 0;
  if (schema._zod.def.type === "prefault") {
    if (!defaultGetter) {
      return generateCheck(doc, ctx, def.innerType, accessor);
    }
    const defaultFn = addConstant(ctx, defaultGetter);
    const inputVar = newVar(ctx);
    doc.write(`let ${inputVar} = ${accessor};`);
    doc.write(`if (${accessor} === undefined) ${inputVar} = ${defaultFn}();`);
    return generateCheck(doc, ctx, def.innerType, inputVar);
  }
  const outputVar = newVar(ctx);
  if (defaultGetter) {
    const defaultFn = addConstant(ctx, defaultGetter);
    const cloneFn = addConstant(ctx, shallowClone);
    doc.write(`let ${outputVar};`);
    doc.write(`if (${accessor} === undefined) {`);
    doc.indented((d) => {
      d.write(`${outputVar} = ${cloneFn}(${defaultFn}());`);
    });
    doc.write(`} else {`);
    doc.indented((d) => {
      const innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar} = ${innerOutput} === undefined ? ${cloneFn}(${defaultFn}()) : ${innerOutput};`);
    });
    doc.write(`}`);
  } else {
    doc.write(`let ${outputVar};`);
    doc.write(`if (${accessor} !== undefined) {`);
    doc.indented((d) => {
      const innerOutput = generateCheck(d, ctx, def.innerType, accessor);
      d.write(`${outputVar} = ${innerOutput};`);
    });
    doc.write(`}`);
  }
  return outputVar;
}
function generateNonOptionalCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const innerOutput = generateCheck(doc, ctx, def.innerType, accessor);
  const outputVar = newVar(ctx);
  doc.write(`const ${outputVar} = ${innerOutput};`);
  doc.write(`if (${outputVar} === undefined) return INVALID;`);
  return outputVar;
}
function generateTupleCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const items = def.items;
  const rest = def.rest;
  doc.write(`if (!Array.isArray(${accessor})) return INVALID;`);
  const optinStart = getTupleOptStart2(items, "optin");
  const optoutStart = getTupleOptStart2(items, "optout");
  if (rest) {
    doc.write(`if (${accessor}.length < ${optinStart}) return INVALID;`);
  } else {
    doc.write(`if (${accessor}.length < ${optinStart} || ${accessor}.length > ${items.length}) return INVALID;`);
  }
  const outputVar = newVar(ctx);
  doc.write(`const ${outputVar} = [];`);
  for (let i = 0; i < items.length; i++) {
    const itemSchema = items[i];
    if (i >= optoutStart) {
      doc.write(`if (${outputVar}.length === ${i}) {`);
      doc.indented((d) => {
        d.write(`if (${i} < ${accessor}.length) {`);
        d.indented((d2) => {
          const elemVar = newVar(ctx);
          d2.write(`const ${elemVar} = ${accessor}[${i}];`);
          const elemOutput = compileChild(d2, ctx, itemSchema, elemVar);
          d2.write(`${outputVar}[${i}] = ${elemOutput};`);
        });
        d.write(`} else {`);
        d.indented((d2) => {
          if (dropsWhenAbsent(itemSchema)) {
            d2.write(`${outputVar}.length = ${i};`);
            return;
          }
          const elemVar = newVar(ctx);
          const branchVar = newVar(ctx);
          d2.write(`const ${elemVar} = undefined;`);
          d2.write(`const ${branchVar} = (() => {`);
          d2.indented((d3) => {
            const elemOutput = compileChild(d3, ctx, itemSchema, elemVar);
            d3.write(`return ${elemOutput};`);
          });
          d2.write(`})();`);
          d2.write(`if (${branchVar} === INVALID || ${branchVar} === undefined) ${outputVar}.length = ${i};`);
          d2.write(`else ${outputVar}[${i}] = ${branchVar};`);
        });
        d.write(`}`);
      });
      doc.write(`}`);
    } else {
      const elemVar = newVar(ctx);
      doc.write(`const ${elemVar} = ${accessor}[${i}];`);
      const elemOutput = compileChild(doc, ctx, itemSchema, elemVar);
      doc.write(`${outputVar}[${i}] = ${elemOutput};`);
    }
  }
  if (rest) {
    const iVar = newVar(ctx);
    const elemVar = newVar(ctx);
    doc.write(`for (let ${iVar} = ${items.length}; ${iVar} < ${accessor}.length; ${iVar}++) {`);
    doc.indented((d) => {
      d.write(`const ${elemVar} = ${accessor}[${iVar}];`);
      const elemOutput = compileChild(d, ctx, rest, elemVar);
      d.write(`${outputVar}[${iVar}] = ${elemOutput};`);
    });
    doc.write(`}`);
  }
  return outputVar;
}
function getTupleOptStart2(items, key) {
  for (let i = items.length - 1; i >= 0; i--) {
    const omittable = key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional";
    if (!omittable)
      return i + 1;
  }
  return 0;
}
function generateUnionCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const options = def.options;
  if (def.discriminator) {
    return generateDiscriminatedUnionCheck(doc, ctx, def, accessor);
  }
  if (def.inclusive === false) {
    throw new ZodCompileUnsupportedError("exclusive unions (z.xor)");
  }
  if (options.length === 0) {
    doc.write("return INVALID;");
    return accessor;
  }
  if (options.length === 1) {
    return generateCheck(doc, ctx, options[0], accessor);
  }
  const allLiterals = options.every((opt) => opt._zod.def.type === "literal" && !opt._zod.def.checks?.length);
  if (allLiterals) {
    const values = new Set(options.flatMap((opt) => opt._zod.def.values));
    const valuesConst = addConstant(ctx, values);
    doc.write(`if (!${valuesConst}.has(${accessor})) return INVALID;`);
    return accessor;
  }
  const outputVar = newVar(ctx);
  doc.write(`let ${outputVar};`);
  for (let i = 0; i < options.length; i++) {
    const opt = options[i];
    if (i === 0) {
      doc.write(`${outputVar} = (() => {`);
    } else {
      doc.write(`if (${outputVar} === INVALID) ${outputVar} = (() => {`);
    }
    doc.indented((d) => {
      const branchOutput = generateCheck(d, ctx, opt, accessor);
      d.write(`return ${branchOutput};`);
    });
    doc.write(`})();`);
  }
  doc.write(`if (${outputVar} === INVALID) return INVALID;`);
  return outputVar;
}
function generateDiscriminatedUnionCheck(doc, ctx, def, accessor) {
  if (def.unionFallback) {
    throw new ZodCompileUnsupportedError("discriminated union with unionFallback");
  }
  if (def.options.length === 0) {
    doc.write("return INVALID;");
    return accessor;
  }
  const discVar = newVar(ctx);
  const outputVar = newVar(ctx);
  doc.write(`const ${discVar} = ${accessor}?.[${esc(def.discriminator)}];`);
  doc.write(`let ${outputVar};`);
  let firstBranch = true;
  const claimed = /* @__PURE__ */ new Set();
  for (const option of def.options) {
    const values = option._zod.propValues?.[def.discriminator];
    if (!values || values.size === 0) {
      throw new ZodCompileUnsupportedError("discriminated union option without static discriminator values");
    }
    for (const value of values) {
      if (claimed.has(value)) {
        throw new ZodCompileUnsupportedError(`duplicate discriminator value ${String(value)}`);
      }
      claimed.add(value);
    }
    const conditions = Array.from(values, (value) => literalEquality(ctx, discVar, value));
    const prefix = firstBranch ? "if" : "else if";
    doc.write(`${prefix} (${conditions.join(" || ")}) {`);
    doc.indented((d) => {
      const branchOutput = generateCheck(d, ctx, option, accessor);
      d.write(`${outputVar} = ${branchOutput};`);
    });
    doc.write(`}`);
    firstBranch = false;
  }
  doc.write(`else { return INVALID; }`);
  return outputVar;
}
function literalEquality(ctx, accessor, value) {
  if (typeof value === "string")
    return `${accessor} === ${esc(value)}`;
  if (typeof value === "number") {
    if (Number.isNaN(value))
      return `Number.isNaN(${accessor})`;
    return `${accessor} === ${value}`;
  }
  if (typeof value === "boolean")
    return `${accessor} === ${value}`;
  if (value === null)
    return `${accessor} === null`;
  if (value === void 0)
    return `${accessor} === undefined`;
  if (typeof value === "bigint")
    return `${accessor} === ${value}n`;
  if (typeof value === "symbol") {
    const symbolConst = addConstant(ctx, value);
    return `${accessor} === ${symbolConst}`;
  }
  throw new ZodCompileUnsupportedError(`literal discriminator value ${String(value)}`);
}
function generateIntersectionCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  ctx.definite = false;
  const leftOutput = compileChild(doc, ctx, def.left, accessor);
  const rightOutput = compileChild(doc, ctx, def.right, accessor);
  const mergeConst = addConstant(ctx, mergeValues);
  const mergedVar = newVar(ctx);
  doc.write(`const ${mergedVar} = ${mergeConst}(${leftOutput}, ${rightOutput});`);
  doc.write(`if (!${mergedVar}.valid) return INVALID;`);
  return `${mergedVar}.data`;
}
function generateRecordCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const isPlainObjectConst = addConstant(ctx, isPlainObject);
  doc.write(`if (!${isPlainObjectConst}(${accessor})) return INVALID;`);
  const outputVar = newVar(ctx);
  const kVar = newVar(ctx);
  const valVar = newVar(ctx);
  doc.write(`const ${outputVar} = {};`);
  const recordDef = def;
  const keyValues = recordDef.partial ? void 0 : def.keyType._zod.values;
  if (keyValues) {
    const inputKeys = [];
    for (const key of keyValues) {
      if (!(typeof key === "string" || typeof key === "number" || typeof key === "symbol")) {
        throw new ZodCompileUnsupportedError(`record key value ${String(key)}`);
      }
      const inputKey = typeof key === "number" ? key.toString() : key;
      if (inputKey === "__proto__") {
        throw new ZodCompileUnsupportedError('record key "__proto__"');
      }
      inputKeys.push(inputKey);
      const keyConst = addConstant(ctx, key);
      const outKey = generateCheck(doc, ctx, def.keyType, keyConst);
      const valueVar = newVar(ctx);
      doc.write(`const ${valueVar} = ${accessor}[${literalPropertyKey(ctx, inputKey)}];`);
      const valOutput = compileChild(doc, ctx, def.valueType, valueVar);
      doc.write(`${outputVar}[${outKey}] = ${valOutput};`);
    }
    const knownKeysConst = addConstant(ctx, new Set(inputKeys));
    doc.write(`for (const ${kVar} in ${accessor}) {`);
    doc.indented((d) => {
      d.write(`if (${knownKeysConst}.has(${kVar})) continue;`);
      if (recordDef.mode === "loose") {
        d.write(`if (${kVar} !== "__proto__") ${outputVar}[${kVar}] = ${accessor}[${kVar}];`);
      } else {
        d.write(`return INVALID;`);
      }
    });
    doc.write(`}`);
    return outputVar;
  }
  const keyDef = def.keyType._zod.def;
  const keyIsBareString = keyDef.type === "string" && keyDef.format === void 0 && !keyDef.coerce && (keyDef.checks?.length ?? 0) === 0;
  if (!keyIsBareString) {
    const isLoose = def.mode === "loose";
    const keyFn = compileFn(def.keyType);
    if (keyFn.definite === false)
      ctx.definite = false;
    const keyFast = addConstant(ctx, keyFn);
    const numericConst = addConstant(ctx, number);
    const outKeyVar = newVar(ctx);
    emitOwnKeys(doc, ctx, accessor, kVar, (d) => {
      d.write(`let ${outKeyVar} = ${keyFast}(${kVar});`);
      d.write(`if (${outKeyVar} === INVALID && typeof ${kVar} === "string" && ${numericConst}.test(${kVar})) ${outKeyVar} = ${keyFast}(Number(${kVar}));`);
      if (isLoose) {
        d.write(`if (${outKeyVar} === INVALID) { ${outputVar}[${kVar}] = ${accessor}[${kVar}]; continue; }`);
      } else {
        d.write(`if (${outKeyVar} === INVALID) return INVALID;`);
      }
      d.write(`if (${outKeyVar} === "__proto__") continue;`);
      const valueVar = newVar(ctx);
      d.write(`const ${valueVar} = ${accessor}[${kVar}];`);
      const valOutput = compileChild(d, ctx, def.valueType, valueVar);
      d.write(`${outputVar}[${outKeyVar}] = ${valOutput};`);
    });
    return outputVar;
  }
  emitOwnKeys(doc, ctx, accessor, kVar, (d) => {
    d.write(`const ${valVar} = ${accessor}[${kVar}];`);
    const valOutput = compileChild(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}[${kVar}] = ${valOutput};`);
  }, `return INVALID;`);
  return outputVar;
}
function emitOwnKeys(doc, ctx, accessor, kVar, body, onSymbol) {
  const propIsEnumerableConst = addConstant(ctx, Object.prototype.propertyIsEnumerable);
  const symsVar = newVar(ctx);
  const keysVar = newVar(ctx);
  const iVar = newVar(ctx);
  doc.write(`const ${symsVar} = Object.getOwnPropertySymbols(${accessor});`);
  doc.write(`const ${keysVar} = Object.getOwnPropertyNames(${accessor});`);
  doc.write(`for (let ${iVar} = 0; ${iVar} < ${keysVar}.length; ${iVar}++) {`);
  doc.indented((d) => {
    d.write(`const ${kVar} = ${keysVar}[${iVar}];`);
    d.write(`if (${kVar} === "__proto__" || !${propIsEnumerableConst}.call(${accessor}, ${kVar})) continue;`);
    body(d);
  });
  doc.write(`}`);
  doc.write(`for (let ${iVar} = 0; ${iVar} < ${symsVar}.length; ${iVar}++) {`);
  doc.indented((d) => {
    d.write(`const ${kVar} = ${symsVar}[${iVar}];`);
    d.write(`if (!${propIsEnumerableConst}.call(${accessor}, ${kVar})) continue;`);
    if (onSymbol)
      d.write(onSymbol);
    else
      body(d);
  });
  doc.write(`}`);
}
function literalPropertyKey(ctx, key) {
  if (typeof key === "string")
    return esc(key);
  return addConstant(ctx, key);
}
function generateMapCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  doc.write(`if (!(${accessor} instanceof Map)) return INVALID;`);
  generateSizeGate(doc, schema, `${accessor}.size`);
  const outputVar = newVar(ctx);
  const kVar = newVar(ctx);
  const valVar = newVar(ctx);
  doc.write(`const ${outputVar} = new Map();`);
  doc.write(`for (const [${kVar}, ${valVar}] of ${accessor}) {`);
  doc.indented((d) => {
    const keyOutput = generateCheck(d, ctx, def.keyType, kVar);
    const valOutput = generateCheck(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}.set(${keyOutput}, ${valOutput});`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateSetCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  doc.write(`if (!(${accessor} instanceof Set)) return INVALID;`);
  generateSizeGate(doc, schema, `${accessor}.size`);
  const outputVar = newVar(ctx);
  const valVar = newVar(ctx);
  doc.write(`const ${outputVar} = new Set();`);
  doc.write(`for (const ${valVar} of ${accessor}) {`);
  doc.indented((d) => {
    const valOutput = generateCheck(d, ctx, def.valueType, valVar);
    d.write(`${outputVar}.add(${valOutput});`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateFileCheck(doc, accessor) {
  doc.write(`if (!(${accessor} instanceof File)) return INVALID;`);
  return accessor;
}
function generateTemplateLiteralCheck(doc, ctx, schema, accessor) {
  doc.write(`if (typeof ${accessor} !== "string") return INVALID;`);
  const pattern = schema._zod.pattern;
  if (pattern) {
    const patternConst = addConstant(ctx, pattern);
    doc.write(`${patternConst}.lastIndex = 0;`);
    doc.write(`if (!${patternConst}.test(${accessor})) return INVALID;`);
  }
  return accessor;
}
function generateLazyCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const getterConst = addUserConstant(ctx, def.getter);
  const cacheConst = addConstant(ctx, { parser: null });
  doc.write(`if (!${cacheConst}.parser) {`);
  doc.indented((d) => {
    d.write(`const inner = ${getterConst}();`);
    d.write(`${cacheConst}.parser = function(input) {`);
    d.indented((d2) => {
      d2.write(`const result = inner._zod.run({ value: input, issues: [] }, {});`);
      d2.write(`return result.issues.length === 0 ? result.value : INVALID;`);
    });
    d.write(`};`);
  });
  doc.write(`}`);
  const outputVar = newVar(ctx);
  doc.write(`const ${outputVar} = ${cacheConst}.parser(${accessor});`);
  doc.write(`if (${outputVar} === INVALID) return INVALID;`);
  return outputVar;
}
function generatePipeCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  const inputOutput = generateCheck(doc, ctx, def.in, accessor);
  if (def.transform) {
    if (isAsyncFunction(def.transform)) {
      throw new ZodCompileAsyncError("z.compile: async transforms in pipes are not supported");
    }
    const transformFn = def.transform;
    const helperFn = (value) => {
      const fakePayload = { value, issues: [], addIssue: pushIssue };
      const result = transformFn(value, fakePayload);
      if (result instanceof Promise)
        return INVALID;
      return fakePayload.issues.length === 0 ? result : INVALID;
    };
    const helperConst = addUserConstant(ctx, helperFn);
    const transformedVar = newVar(ctx);
    doc.write(`const ${transformedVar} = ${helperConst}(${inputOutput});`);
    doc.write(`if (${transformedVar} === INVALID) return INVALID;`);
    return generateCheck(doc, ctx, def.out, transformedVar);
  } else {
    return generateCheck(doc, ctx, def.out, inputOutput);
  }
}
function isAsyncFunction(fn) {
  return typeof fn === "function" && (fn.constructor.name === "AsyncFunction" || fn[Symbol.toStringTag] === "AsyncFunction");
}
function generateCustomCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  if (def.fn) {
    if (isAsyncFunction(def.fn)) {
      throw new ZodCompileAsyncError("z.compile: async custom predicates are not supported");
    }
    const fnConst = addUserConstant(ctx, def.fn);
    const throwAsyncConst = addConstant(ctx, throwAsync);
    const resVar = newVar(ctx);
    doc.write(`const ${resVar} = ${fnConst}(${accessor});`);
    doc.write(`if (${resVar} instanceof Promise) ${throwAsyncConst}();`);
    doc.write(`if (!${resVar}) return INVALID;`);
  } else {
    throw new ZodCompileUnsupportedError("custom schema without a predicate function");
  }
  return accessor;
}
function runtimeCatch(innerSchema, catchValue, value) {
  const result = innerSchema._zod.run({ value, issues: [] }, {});
  if (result && typeof result.then === "function")
    return INVALID;
  const r = result;
  if (r.issues.length === 0)
    return r.value;
  return catchValue();
}
function generateCatchCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  if (!def.catchValue[CONSTANT_CATCH]) {
    throw new ZodCompileUnsupportedError("catch with a callback (only a constant catch value compiles)", false);
  }
  const outputVar = newVar(ctx);
  doc.write(`let ${outputVar} = (() => {`);
  doc.indented((d) => {
    const innerOut = compileChild(d, ctx, def.innerType, accessor);
    d.write(`return ${innerOut};`);
  });
  doc.write(`})();`);
  const innerConst = addConstant(ctx, def.innerType);
  const catchConst = addUserConstant(ctx, def.catchValue);
  const catchHelperConst = addConstant(ctx, runtimeCatch);
  doc.write(`if (${outputVar} === INVALID) {`);
  doc.indented((d) => {
    d.write(`${outputVar} = ${catchHelperConst}(${innerConst}, ${catchConst}, ${accessor});`);
    d.write(`if (${outputVar} === INVALID) return INVALID;`);
  });
  doc.write(`}`);
  return outputVar;
}
function generateTransformCheck(doc, ctx, schema, accessor) {
  const def = schema._zod.def;
  if (def.transform) {
    if (isAsyncFunction(def.transform)) {
      throw new ZodCompileAsyncError("z.compile: async transforms are not supported");
    }
    const transformFn = def.transform;
    const helperFn = (value) => {
      const fakePayload = { value, issues: [], addIssue: pushIssue };
      const result = transformFn(value, fakePayload);
      if (result instanceof Promise)
        return INVALID;
      return fakePayload.issues.length === 0 ? result : INVALID;
    };
    const helperConst = addUserConstant(ctx, helperFn);
    const outputVar = newVar(ctx);
    doc.write(`const ${outputVar} = ${helperConst}(${accessor});`);
    doc.write(`if (${outputVar} === INVALID) return INVALID;`);
    return outputVar;
  }
  return accessor;
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _coercedString(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", coerce: true, ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mac(Class2, params) {
  return new Class2({
    type: "string",
    format: "mac",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _creditCard(Class2, params) {
  return new Class2({
    type: "string",
    format: "credit_card",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _iban(Class2, params) {
  return new Class2({
    type: "string",
    format: "iban",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
var TimePrecision = {
  Any: null,
  Minute: -1,
  Second: 0,
  Millisecond: 3,
  Microsecond: 6
};
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _coercedNumber(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", coerce: true, checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _float64(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "int32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint32(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "uint32",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class2, params) {
  return new Class2({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBoolean(Class2, params) {
  return new Class2({
    type: "boolean",
    coerce: true,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _bigint(Class2, params) {
  return new Class2({
    type: "bigint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBigint(Class2, params) {
  return new Class2({
    type: "bigint",
    coerce: true,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _int64(Class2, params) {
  return new Class2({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "int64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uint64(Class2, params) {
  return new Class2({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "uint64",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _symbol(Class2, params) {
  return new Class2({
    type: "symbol",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _undefined2(Class2, params) {
  return new Class2({
    type: "undefined",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _any(Class2) {
  return new Class2({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _void(Class2, params) {
  return new Class2({
    type: "void",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _date(Class2, params) {
  return new Class2({
    type: "date",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedDate(Class2, params) {
  return new Class2({
    type: "date",
    coerce: true,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nan(Class2, params) {
  return new Class2({
    type: "nan",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _positive(params) {
  return /* @__PURE__ */ _gt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _negative(params) {
  return /* @__PURE__ */ _lt(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonpositive(params) {
  return /* @__PURE__ */ _lte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _nonnegative(params) {
  return /* @__PURE__ */ _gte(0, params);
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxSize(maximum, params) {
  return new $ZodCheckMaxSize({
    check: "max_size",
    ...normalizeParams(params),
    maximum
  });
}
// @__NO_SIDE_EFFECTS__
function _minSize(minimum, params) {
  return new $ZodCheckMinSize({
    check: "min_size",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _size(size, params) {
  return new $ZodCheckSizeEquals({
    check: "size_equals",
    ...normalizeParams(params),
    size
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _property(property, schema, params) {
  return new $ZodCheckProperty({
    check: "property",
    property,
    schema,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _properties(shape, params) {
  return new $ZodCheckProperties({
    check: "properties",
    shape,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _mime(types, params) {
  return new $ZodCheckMimeType({
    check: "mime_type",
    mime: types,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return /* @__PURE__ */ _overwrite((input2) => input2.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return /* @__PURE__ */ _overwrite((input2) => input2.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return /* @__PURE__ */ _overwrite((input2) => input2.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return /* @__PURE__ */ _overwrite((input2) => input2.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return /* @__PURE__ */ _overwrite((input2) => slugify(input2));
}
// @__NO_SIDE_EFFECTS__
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _union(Class2, options, params) {
  return new Class2({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
function _xor(Class2, options, params) {
  return new Class2({
    type: "union",
    options,
    inclusive: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _discriminatedUnion(Class2, discriminator, options, params) {
  return new Class2({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _intersection(Class2, left, right) {
  return new Class2({
    type: "intersection",
    left,
    right
  });
}
// @__NO_SIDE_EFFECTS__
function _tuple(Class2, items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new Class2({
    type: "tuple",
    items,
    rest,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _record(Class2, keyType, valueType, params) {
  return new Class2({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _map(Class2, keyType, valueType, params) {
  return new Class2({
    type: "map",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _set(Class2, valueType, params) {
  return new Class2({
    type: "set",
    valueType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _enum(Class2, values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new Class2({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nativeEnum(Class2, entries, params) {
  return new Class2({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _literal(Class2, value, params) {
  return new Class2({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _file(Class2, params) {
  return new Class2({
    type: "file",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _transform(Class2, fn) {
  return new Class2({
    type: "transform",
    transform: fn
  });
}
// @__NO_SIDE_EFFECTS__
function _optional(Class2, innerType) {
  return new Class2({
    type: "optional",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _nullable(Class2, innerType) {
  return new Class2({
    type: "nullable",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _default(Class2, innerType, defaultValue) {
  return new Class2({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
// @__NO_SIDE_EFFECTS__
function _nonoptional(Class2, innerType, params) {
  return new Class2({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _success(Class2, innerType) {
  return new Class2({
    type: "success",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _catch(Class2, innerType, catchValue) {
  return new Class2({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
  });
}
// @__NO_SIDE_EFFECTS__
function _pipe(Class2, in_, out) {
  return new Class2({
    type: "pipe",
    in: in_,
    out
  });
}
// @__NO_SIDE_EFFECTS__
function _readonly(Class2, innerType) {
  return new Class2({
    type: "readonly",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _templateLiteral(Class2, parts, params) {
  return new Class2({
    type: "template_literal",
    parts,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lazy(Class2, getter) {
  return new Class2({
    type: "lazy",
    getter
  });
}
// @__NO_SIDE_EFFECTS__
function _promise(Class2, innerType) {
  return new Class2({
    type: "promise",
    innerType
  });
}
// @__NO_SIDE_EFFECTS__
function _custom(Class2, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _refine(Class2, fn, _params) {
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = /* @__PURE__ */ _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// @__NO_SIDE_EFFECTS__
function describe(description) {
  const ch = new $ZodCheck({ check: "describe" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, description });
    }
  ];
  ch._zod.check = () => {
  };
  return ch;
}
// @__NO_SIDE_EFFECTS__
function meta(metadata) {
  const ch = new $ZodCheck({ check: "meta" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, ...metadata });
    }
  ];
  ch._zod.check = () => {
  };
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _stringbool(Classes, _params) {
  const params = normalizeParams(_params);
  let truthyArray = params.truthy ?? ["true", "1", "yes", "on", "y", "enabled"];
  let falsyArray = params.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  if (params.case !== "sensitive") {
    truthyArray = truthyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
    falsyArray = falsyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
  }
  const truthySet = new Set(truthyArray);
  const falsySet = new Set(falsyArray);
  const _Codec = Classes.Codec ?? $ZodCodec;
  const _Boolean = Classes.Boolean ?? $ZodBoolean;
  const _String = Classes.String ?? $ZodString;
  const stringSchema = new _String({ type: "string", error: params.error });
  const booleanSchema = new _Boolean({ type: "boolean", error: params.error });
  const codec2 = new _Codec({
    type: "pipe",
    in: stringSchema,
    out: booleanSchema,
    transform: ((input2, payload) => {
      let data = input2;
      if (params.case !== "sensitive")
        data = data.toLowerCase();
      if (truthySet.has(data)) {
        return true;
      } else if (falsySet.has(data)) {
        return false;
      } else {
        payload.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...truthySet, ...falsySet],
          input: payload.value,
          inst: codec2,
          continue: false
        });
        return {};
      }
    }),
    reverseTransform: ((input2, _payload) => {
      if (input2 === true) {
        return truthyArray[0] || "true";
      } else {
        return falsyArray[0] || "false";
      }
    }),
    error: params.error
  });
  codec2._zod.bag.truthy = truthyArray;
  codec2._zod.bag.falsy = falsyArray;
  codec2._zod.bag.case = params.case ?? "insensitive";
  return codec2;
}
// @__NO_SIDE_EFFECTS__
function _stringFormat(Class2, format, fnOrRegex, _params = {}) {
  const params = normalizeParams(_params);
  const def = {
    check: "string_format",
    type: "string",
    format,
    fn: typeof fnOrRegex === "function" ? fnOrRegex : (val) => fnOrRegex.test(val),
    ...params
  };
  if (fnOrRegex instanceof RegExp) {
    def.pattern = fnOrRegex;
  }
  const inst = new Class2(def);
  return inst;
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {
    }),
    io: params?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? void 0
  };
}
function handleUnrepresentable(schema, ctx, json2, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === void 0 || result === "throw")
    throw new Error(message);
  Object.assign(json2, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a3;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = void 0;
  ctx.sharedEmitDoneFor = void 0;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta3 = ctx.metadataRegistry.get(schema);
  if (meta3)
    assignProps(result.schema, meta3);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a3 = result.schema).default ?? (_a3.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id2) => id2);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema2 = seen.schema;
    for (const key in schema2) {
      delete schema2[key];
    }
    schema2.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]);
var UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members2) {
  const objects = [];
  for (const member of members2) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required2 = /* @__PURE__ */ new Set();
  for (const object2 of objects) {
    for (const key in object2.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === void 0)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object2.required ?? [])
      required2.add(key);
  }
  const folded = { type: "object", properties };
  if (required2.size)
    folded.required = [...required2];
  if (objects.every((object2) => object2.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object2 of objects) {
      const constraint = undeclaredConstraint(object2);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json2) {
  const allOf = json2.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json2)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union2 = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union2[k]));
    if (Object.keys(union2).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union2);
    const branches = union2[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json2.allOf;
  assignProps(json2, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema2 = seen.def ?? seen.schema;
    const _cached = { ...schema2 };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema2.allOf = schema2.allOf ?? [];
        schema2.allOf.push(refSchema);
      } else {
        assignProps(schema2, refSchema);
      }
      assignProps(schema2, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema2[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema2[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema2.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema2) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema2[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema2,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        compactTypeUnion(entry[1].def ?? entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = /* @__PURE__ */ new Map();
      for (const seen of ctx.seen.values()) {
        for (const json2 of [seen.schema, seen.def]) {
          const allOf = json2?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json2);
          else
            carriers.set(allOf, [json2]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json2 of carriers.get(allOf) ?? [])
          foldIntersection(json2);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {
  } else {
  }
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== void 0 && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) {
  } else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  if (agg[key] === void 0 || value > agg[key])
    agg[key] = value;
};
var narrowMax = (agg, key, value) => {
  if (agg[key] === void 0 || value < agg[key])
    agg[key] = value;
};
var narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
  agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
var contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== void 0)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== void 0)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== void 0)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== void 0)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== void 0)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== void 0) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
};
var exactPatterns = /* @__PURE__ */ new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url2]
]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
  const json2 = _json;
  json2.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json2.minLength = minimum;
  if (typeof maximum === "number")
    json2.maxLength = maximum;
  if (format) {
    json2.format = formatMap[format] ?? format;
    if (json2.format === "")
      delete json2.format;
    if (format === "time" || laxFormat) {
      delete json2.format;
    }
  }
  if (contentEncoding)
    json2.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json2.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json2.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json2.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json2.minimum = exclusiveMinimum;
      json2.exclusiveMinimum = true;
    } else {
      json2.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json2.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json2.maximum = exclusiveMaximum;
      json2.exclusiveMaximum = true;
    } else {
      json2.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json2.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = /* @__PURE__ */ new Set();
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json2, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first, ...rest] = divisors;
    if (first !== void 0)
      json2.multipleOf = first;
    if (rest.length)
      json2.allOf = [...json2.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
var booleanProcessor = (_schema, _ctx, json2, _params) => {
  json2.type = "boolean";
};
var bigintProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "BigInt cannot be represented in JSON Schema");
};
var symbolProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Symbols cannot be represented in JSON Schema");
};
var nullProcessor = (_schema, ctx, json2, _params) => {
  if (ctx.target === "openapi-3.0") {
    json2.type = "string";
    json2.nullable = true;
    json2.enum = [null];
  } else {
    json2.type = "null";
  }
};
var undefinedProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Undefined cannot be represented in JSON Schema");
};
var voidProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Void cannot be represented in JSON Schema");
};
var neverProcessor = (_schema, _ctx, json2, _params) => {
  json2.not = {};
};
var anyProcessor = (_schema, _ctx, _json, _params) => {
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {
};
var dateProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Date cannot be represented in JSON Schema");
};
var enumProcessor = (schema, _ctx, json2, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.length === 0) {
    json2.not = {};
    return;
  }
  if (values.every((v) => typeof v === "number"))
    json2.type = "number";
  if (values.every((v) => typeof v === "string"))
    json2.type = "string";
  json2.enum = values;
};
var literalProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json2.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === void 0) {
      if (handleUnrepresentable(schema, ctx, json2, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json2, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {
  } else if (vals.length === 1) {
    const val = vals[0];
    json2.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json2.enum = [val];
    } else {
      json2.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json2.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json2.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json2.type = "boolean";
    if (vals.every((v) => v === null))
      json2.type = "null";
    json2.enum = vals;
  }
};
var nanProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "NaN cannot be represented in JSON Schema");
};
var templateLiteralProcessor = (schema, _ctx, json2, _params) => {
  const _json = json2;
  const pattern = schema._zod.pattern;
  if (!pattern)
    throw new Error("Pattern not found in template literal");
  _json.type = "string";
  _json.pattern = pattern.source;
};
var fileProcessor = (schema, _ctx, json2, _params) => {
  const _json = json2;
  _json.type = "string";
  _json.format = "binary";
  _json.contentEncoding = "binary";
  const { minimum, maximum, mime } = aggregateChecks(schema);
  if (minimum !== void 0)
    _json.minLength = minimum;
  if (maximum !== void 0)
    _json.maxLength = maximum;
  if (!mime)
    return;
  if (mime.length === 0)
    _json.not = {};
  else if (mime.length === 1)
    _json.contentMediaType = mime[0];
  else
    _json.anyOf = mime.map((m) => ({ contentMediaType: m }));
};
var successProcessor = (_schema, _ctx, json2, _params) => {
  json2.type = "boolean";
};
var customProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Custom types cannot be represented in JSON Schema");
};
var functionProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Function types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Transforms cannot be represented in JSON Schema");
};
var mapProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Map cannot be represented in JSON Schema");
};
var setProcessor = (schema, ctx, json2, params) => {
  handleUnrepresentable(schema, ctx, json2, params, "Set cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json2.minItems = minimum;
  if (typeof maximum === "number")
    json2.maxItems = maximum;
  json2.type = "array";
  json2.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json2, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json2.type = "object";
  json2.properties = {};
  for (const key in shape) {
    assignProp(json2.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json2.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json2.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json2.additionalProperties = false;
  } else if (def.catchall) {
    json2.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json2.oneOf = options;
  } else {
    json2.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json2.allOf = allOf;
  ctx.intersections.push(allOf);
};
var tupleProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  json2.type = "array";
  const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
  const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
  const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  }));
  const rest = def.rest ? processSchema(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
  }) : null;
  let minItems = def.items.length;
  while (minItems > 0) {
    const item = def.items[minItems - 1];
    const optional2 = ctx.io === "input" ? inputOptin(item) !== void 0 : item._zod.optout === "optional";
    if (!optional2)
      break;
    minItems--;
  }
  const maxItems = def.items.length;
  const isClosed = !def.rest;
  if (ctx.target === "draft-2020-12") {
    json2.prefixItems = prefixItems;
    if (isClosed) {
      json2.items = false;
    } else if (rest) {
      json2.items = rest;
    }
    if (minItems > 0)
      json2.minItems = minItems;
    if (isClosed)
      json2.maxItems = maxItems;
  } else if (ctx.target === "openapi-3.0") {
    json2.items = {
      anyOf: prefixItems
    };
    if (rest) {
      json2.items.anyOf.push(rest);
    }
    if (minItems > 0)
      json2.minItems = minItems;
    if (isClosed)
      json2.maxItems = maxItems;
  } else {
    json2.items = prefixItems;
    if (isClosed) {
      json2.additionalItems = false;
    } else if (rest) {
      json2.additionalItems = rest;
    }
    if (minItems > 0)
      json2.minItems = minItems;
    if (isClosed)
      json2.maxItems = maxItems;
  }
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json2.minItems = minimum;
  if (typeof maximum === "number")
    json2.maxItems = maximum;
};
function stringifyKeyNames(bySchema, json2, visited) {
  if (json2.$ref) {
    if (visited.has(json2))
      return json2;
    visited.add(json2);
    const def = bySchema.get(json2)?.def;
    if (!def)
      return json2;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json2 : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json2[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json2 = { ...json2, [keyword]: mapped };
  }
  const types = Array.isArray(json2.type) ? json2.type : [json2.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values = json2.enum ?? (json2.const !== void 0 ? [json2.const] : void 0);
  if (!numericType && !values?.some((v) => typeof v === "number"))
    return json2;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json2;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values)
    rest.pattern = (types.includes("number") ? number : integer).source;
  return rest;
}
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
  const bySchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema))
      bySchema.set(entry.schema, entry);
  }
  const rewrites = /* @__PURE__ */ new Map();
  for (const record4 of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record4);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
var recordProcessor = (schema, ctx, _json, params) => {
  const json2 = _json;
  const def = schema._zod.def;
  json2.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json2.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json2.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json2.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json2.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json2.required = validKeyValues.map(String);
    }
  }
};
var nullableProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json2.nullable = true;
  } else {
    json2.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json2, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json2, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json2, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json2.default = value;
};
var prefaultProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json2, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json2._prefault = value;
};
var catchProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(void 0);
  } catch {
    handleUnrepresentable(schema, ctx, json2, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json2.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json2, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json2.readOnly = true;
};
var promiseProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var allProcessors = {
  string: stringProcessor,
  number: numberProcessor,
  boolean: booleanProcessor,
  bigint: bigintProcessor,
  symbol: symbolProcessor,
  null: nullProcessor,
  undefined: undefinedProcessor,
  void: voidProcessor,
  never: neverProcessor,
  any: anyProcessor,
  unknown: unknownProcessor,
  date: dateProcessor,
  enum: enumProcessor,
  literal: literalProcessor,
  nan: nanProcessor,
  template_literal: templateLiteralProcessor,
  file: fileProcessor,
  success: successProcessor,
  custom: customProcessor,
  function: functionProcessor,
  transform: transformProcessor,
  map: mapProcessor,
  set: setProcessor,
  array: arrayProcessor,
  object: objectProcessor,
  union: unionProcessor,
  intersection: intersectionProcessor,
  tuple: tupleProcessor,
  record: recordProcessor,
  nullable: nullableProcessor,
  nonoptional: nonoptionalProcessor,
  default: defaultProcessor,
  prefault: prefaultProcessor,
  catch: catchProcessor,
  pipe: pipeProcessor,
  readonly: readonlyProcessor,
  promise: promiseProcessor,
  optional: optionalProcessor,
  lazy: lazyProcessor
};
function toJSONSchema(input2, params) {
  if ("_idmap" in input2) {
    const registry2 = input2;
    const ctx2 = initializeContext({ ...params, processors: allProcessors });
    const defs = {};
    for (const entry of registry2._idmap.entries()) {
      const [_, schema] = entry;
      processSchema(schema, ctx2);
    }
    const schemas = {};
    const external = {
      registry: registry2,
      uri: params?.uri,
      defs
    };
    ctx2.external = external;
    for (const entry of registry2._idmap.entries()) {
      const [key, schema] = entry;
      extractDefs(ctx2, schema);
      assignProp(schemas, key, finalize(ctx2, schema));
    }
    if (Object.keys(defs).length > 0) {
      const defsSegment = ctx2.target === "draft-2020-12" ? "$defs" : "definitions";
      schemas.__shared = {
        [defsSegment]: defs
      };
    }
    return { schemas };
  }
  const ctx = initializeContext({ ...params, processors: allProcessors });
  processSchema(input2, ctx);
  extractDefs(ctx, input2);
  return finalize(ctx, input2);
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-generator.js
var JSONSchemaGenerator = class {
  /** @deprecated Access via ctx instead */
  get metadataRegistry() {
    return this.ctx.metadataRegistry;
  }
  /** @deprecated Access via ctx instead */
  get target() {
    return this.ctx.target;
  }
  // annotated so the .d.cts emits an indexed access rather than an inline `import()` of an ESM path
  /** @deprecated Access via ctx instead */
  get unrepresentable() {
    return this.ctx.unrepresentable;
  }
  /** @deprecated Access via ctx instead */
  get override() {
    return this.ctx.override;
  }
  /** @deprecated Access via ctx instead */
  get io() {
    return this.ctx.io;
  }
  /** @deprecated Access via ctx instead */
  get counter() {
    return this.ctx.counter;
  }
  set counter(value) {
    this.ctx.counter = value;
  }
  /** @deprecated Access via ctx instead */
  get seen() {
    return this.ctx.seen;
  }
  constructor(params) {
    let normalizedTarget = params?.target ?? "draft-2020-12";
    if (normalizedTarget === "draft-4")
      normalizedTarget = "draft-04";
    if (normalizedTarget === "draft-7")
      normalizedTarget = "draft-07";
    this.ctx = initializeContext({
      processors: allProcessors,
      target: normalizedTarget,
      ...params?.metadata && { metadata: params.metadata },
      ...params?.unrepresentable && { unrepresentable: params.unrepresentable },
      ...params?.override && { override: params.override },
      ...params?.io && { io: params.io }
    });
  }
  /**
   * Process a schema to prepare it for JSON Schema generation.
   * This must be called before emit().
   */
  process(schema, _params = { path: [], schemaPath: [] }) {
    return processSchema(schema, this.ctx, _params);
  }
  /**
   * Emit the final JSON Schema after processing.
   * Must call process() first.
   */
  emit(schema, _params) {
    if (_params) {
      if (_params.cycles)
        this.ctx.cycles = _params.cycles;
      if (_params.reused)
        this.ctx.reused = _params.reused;
      if (_params.external)
        this.ctx.external = _params.external;
    }
    this.ctx.sharedDefsExtractedFor = void 0;
    this.ctx.sharedEmitDoneFor = void 0;
    extractDefs(this.ctx, schema);
    const result = finalize(this.ctx, schema);
    const { "~standard": _, ...plainResult } = result;
    return plainResult;
  }
};

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema.js
var json_schema_exports = {};

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
var schemas_exports2 = {};
__export(schemas_exports2, {
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default2,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base642,
  base64url: () => base64url3,
  bigint: () => bigint2,
  boolean: () => boolean2,
  catch: () => _catch2,
  check: () => check,
  cidrv4: () => cidrv42,
  cidrv6: () => cidrv62,
  codec: () => codec,
  creditCard: () => creditCard2,
  cuid: () => cuid3,
  cuid2: () => cuid22,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date2,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e1642,
  email: () => email2,
  emoji: () => emoji2,
  enum: () => _enum2,
  exactOptional: () => exactOptional,
  file: () => file,
  float32: () => float32,
  float64: () => float64,
  function: () => _function,
  guid: () => guid2,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban2,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv42,
  ipv6: () => ipv62,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid2,
  lazy: () => lazy,
  literal: () => literal,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  mac: () => mac2,
  map: () => map,
  meta: () => meta2,
  nan: () => nan,
  nanoid: () => nanoid2,
  nativeEnum: () => nativeEnum,
  never: () => never,
  nonoptional: () => nonoptional,
  null: () => _null3,
  nullable: () => nullable,
  nullish: () => nullish2,
  number: () => number2,
  object: () => object,
  optional: () => optional,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  prefault: () => prefault,
  preprocess: () => preprocess,
  promise: () => promise,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  set: () => set,
  strictObject: () => strictObject,
  string: () => string2,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  transform: () => transform,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid2,
  undefined: () => _undefined3,
  union: () => union,
  unknown: () => unknown,
  url: () => url,
  uuid: () => uuid2,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  void: () => _void2,
  xid: () => xid2,
  xor: () => xor
});

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input2) {
    if (type === "number" && typeof input2 === "number" && !Number.isFinite(input2)) {
      return String(input2);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type": {
        const expected = getTypeName(issue2.expected);
        const receivedType = parsedType(issue2.input);
        const received = getTypeName(receivedType, issue2.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        if (issue2.options && Array.isArray(issue2.options) && issue2.options.length > 0) {
          const opts = issue2.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue2.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/checks.js
var checks_exports2 = {};
__export(checks_exports2, {
  endsWith: () => _endsWith,
  gt: () => _gt,
  gte: () => _gte,
  includes: () => _includes,
  length: () => _length,
  lowercase: () => _lowercase,
  lt: () => _lt,
  lte: () => _lte,
  maxLength: () => _maxLength,
  maxSize: () => _maxSize,
  mime: () => _mime,
  minLength: () => _minLength,
  minSize: () => _minSize,
  multipleOf: () => _multipleOf,
  negative: () => _negative,
  nonnegative: () => _nonnegative,
  nonpositive: () => _nonpositive,
  normalize: () => _normalize,
  overwrite: () => _overwrite,
  positive: () => _positive,
  properties: () => _properties,
  property: () => _property,
  regex: () => _regex,
  size: () => _size,
  slugify: () => _slugify,
  startsWith: () => _startsWith,
  toLowerCase: () => _toLowerCase,
  toUpperCase: () => _toUpperCase,
  trim: () => _trim,
  uppercase: () => _uppercase
});

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue2) => {
    self.issues.push(issue2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues2) => {
    self.issues.push(...issues2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodError = /* @__PURE__ */ $constructor("ZodError", initializer2);
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, void 0, {
  Parent: Error
});

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/parse.js
var parse2 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode2 = /* @__PURE__ */ _encode(ZodRealError);
var decode2 = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync2 = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync2 = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode2 = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode2 = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync2 = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync2 = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en_default());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(util_exports.mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta3) {
    reg.add(this, meta3);
    return this;
  },
  refine(check2, params) {
    return this.check(refine(check2, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default2(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch2(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return util_exports.hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    util_exports.own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse2(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync2(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse2(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync2(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    util_exports.own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode2(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode2(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync2(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync2(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode2(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode2(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync2(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync2(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ $constructor(
  "_ZodString",
  (inst, def) => {
    $ZodString.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => stringProcessor(inst, ctx, json2, params);
  },
  /* @__PURE__ */ util_exports.derived({
    format: (inst) => aggregateChecks(inst).format ?? null,
    minLength: (inst) => aggregateChecks(inst).minimum ?? null,
    maxLength: (inst) => aggregateChecks(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  })
);
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email2(params) {
  return _email(ZodEmail, params);
}
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function guid2(params) {
  return _guid(ZodGUID, params);
}
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid2(params) {
  return _uuid(ZodUUID, params);
}
function uuidv4(params) {
  return _uuidv4(ZodUUID, params);
}
function uuidv6(params) {
  return _uuidv6(ZodUUID, params);
}
function uuidv7(params) {
  return _uuidv7(ZodUUID, params);
}
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodURL, params);
}
function httpUrl(params) {
  return _url(ZodURL, {
    protocol: httpProtocol,
    hostname: domain,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function emoji2(params) {
  return _emoji2(ZodEmoji, params);
}
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function nanoid2(params) {
  return _nanoid(ZodNanoID, params);
}
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid3(params) {
  return _cuid(ZodCUID, params);
}
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid22(params) {
  return _cuid2(ZodCUID2, params);
}
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ulid2(params) {
  return _ulid(ZodULID, params);
}
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function xid2(params) {
  return _xid(ZodXID, params);
}
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ksuid2(params) {
  return _ksuid(ZodKSUID, params);
}
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv42(params) {
  return _ipv4(ZodIPv4, params);
}
var ZodMAC = /* @__PURE__ */ $constructor("ZodMAC", (inst, def) => {
  $ZodMAC.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function mac2(params) {
  return _mac(ZodMAC, params);
}
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv62(params) {
  return _ipv6(ZodIPv6, params);
}
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv42(params) {
  return _cidrv4(ZodCIDRv4, params);
}
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv62(params) {
  return _cidrv6(ZodCIDRv6, params);
}
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base642(params) {
  return _base64(ZodBase64, params);
}
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64url3(params) {
  return _base64url(ZodBase64URL, params);
}
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function e1642(params) {
  return _e164(ZodE164, params);
}
var ZodCreditCard = /* @__PURE__ */ $constructor("ZodCreditCard", (inst, def) => {
  $ZodCreditCard.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function creditCard2(params) {
  return _creditCard(ZodCreditCard, params);
}
var ZodIBAN = /* @__PURE__ */ $constructor("ZodIBAN", (inst, def) => {
  $ZodIBAN.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function iban2(params) {
  return _iban(ZodIBAN, params);
}
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function jwt(params) {
  return _jwt(ZodJWT, params);
}
var ZodCustomStringFormat = /* @__PURE__ */ $constructor("ZodCustomStringFormat", (inst, def) => {
  $ZodCustomStringFormat.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return _stringFormat(ZodCustomStringFormat, format, fnOrRegex, _params);
}
function hostname2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hostname", hostname, _params);
}
function hex2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hex", hex, _params);
}
function currencyCode2(_params) {
  return _stringFormat(ZodCustomStringFormat, "currency_code", currencyCode, _params);
}
function hash(alg, params) {
  const enc = params?.enc ?? "hex";
  const format = `${alg}_${enc}`;
  const regex = regexes_exports[format];
  if (!regex)
    throw new Error(`Unrecognized hash format: ${format}`);
  return _stringFormat(ZodCustomStringFormat, format, regex, params);
}
var ZodNumber = /* @__PURE__ */ $constructor(
  "ZodNumber",
  (inst, def) => {
    $ZodNumber.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => numberProcessor(inst, ctx, json2, params);
    inst.isFinite = true;
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => {
      const { minimum, exclusiveMinimum } = aggregateChecks(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      const { maximum, exclusiveMaximum } = aggregateChecks(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      const { isInt, multipleOf } = aggregateChecks(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
function float32(params) {
  return _float32(ZodNumberFormat, params);
}
function float64(params) {
  return _float64(ZodNumberFormat, params);
}
function int32(params) {
  return _int32(ZodNumberFormat, params);
}
function uint32(params) {
  return _uint32(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => booleanProcessor(inst, ctx, json2, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodBigInt = /* @__PURE__ */ $constructor(
  "ZodBigInt",
  (inst, def) => {
    $ZodBigInt.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => bigintProcessor(inst, ctx, json2, params);
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => aggregateChecks(inst).minimum ?? null,
    maxValue: (inst) => aggregateChecks(inst).maximum ?? null,
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    positive(params) {
      return this.check(_gt(BigInt(0), params));
    },
    negative(params) {
      return this.check(_lt(BigInt(0), params));
    },
    nonpositive(params) {
      return this.check(_lte(BigInt(0), params));
    },
    nonnegative(params) {
      return this.check(_gte(BigInt(0), params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    }
  })
);
function bigint2(params) {
  return _bigint(ZodBigInt, params);
}
var ZodBigIntFormat = /* @__PURE__ */ $constructor("ZodBigIntFormat", (inst, def) => {
  $ZodBigIntFormat.init(inst, def);
  ZodBigInt.init(inst, def);
});
function int64(params) {
  return _int64(ZodBigIntFormat, params);
}
function uint64(params) {
  return _uint64(ZodBigIntFormat, params);
}
var ZodSymbol = /* @__PURE__ */ $constructor("ZodSymbol", (inst, def) => {
  $ZodSymbol.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => symbolProcessor(inst, ctx, json2, params);
});
function symbol(params) {
  return _symbol(ZodSymbol, params);
}
var ZodUndefined = /* @__PURE__ */ $constructor("ZodUndefined", (inst, def) => {
  $ZodUndefined.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => undefinedProcessor(inst, ctx, json2, params);
});
function _undefined3(params) {
  return _undefined2(ZodUndefined, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullProcessor(inst, ctx, json2, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodAny = /* @__PURE__ */ $constructor("ZodAny", (inst, def) => {
  $ZodAny.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => anyProcessor(inst, ctx, json2, params);
});
function any() {
  return _any(ZodAny);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unknownProcessor(inst, ctx, json2, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => neverProcessor(inst, ctx, json2, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodVoid = /* @__PURE__ */ $constructor("ZodVoid", (inst, def) => {
  $ZodVoid.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => voidProcessor(inst, ctx, json2, params);
});
function _void2(params) {
  return _void(ZodVoid, params);
}
var ZodDate = /* @__PURE__ */ $constructor(
  "ZodDate",
  (inst, def) => {
    $ZodDate.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => dateProcessor(inst, ctx, json2, params);
    inst.min = (value, params) => inst.check(_gte(value, params));
    inst.max = (value, params) => inst.check(_lte(value, params));
  },
  /* @__PURE__ */ util_exports.derived({
    minDate: (inst) => {
      const { minimum } = aggregateChecks(inst);
      return minimum ? new Date(minimum) : null;
    },
    maxDate: (inst) => {
      const { maximum } = aggregateChecks(inst);
      return maximum ? new Date(maximum) : null;
    }
  }, {})
);
function date2(params) {
  return _date(ZodDate, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => arrayProcessor(inst, ctx, json2, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
function keyof(schema) {
  const shape = schema._zod.def.shape;
  return _enum2(Object.keys(shape));
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => objectProcessor(inst, ctx, json2, params);
  util_exports.installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum2(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return util_exports.extend(this, incoming);
  },
  safeExtend(incoming) {
    return util_exports.safeExtend(this, incoming);
  },
  merge(other) {
    return util_exports.merge(this, other);
  },
  pick(mask) {
    return util_exports.pick(this, mask);
  },
  omit(mask) {
    return util_exports.omit(this, mask);
  },
  partial(...args) {
    return util_exports.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return util_exports.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return util_exports.required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...util_exports.normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...util_exports.normalizeParams(params)
  });
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...util_exports.normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodXor = /* @__PURE__ */ $constructor("ZodXor", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodXor.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function xor(options, params) {
  return new ZodXor({
    type: "union",
    options,
    inclusive: false,
    ...util_exports.normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => intersectionProcessor(inst, ctx, json2, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodTuple = /* @__PURE__ */ $constructor("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => tupleProcessor(inst, ctx, json2, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest
    });
  },
  partial() {
    const def = this._zod.def;
    if (def.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map((item) => new ZodOptional({ type: "optional", innerType: item }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...util_exports.normalizeParams(params)
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => recordProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...util_exports.normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params),
    partial: true
  });
}
function looseRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    mode: "loose",
    ...util_exports.normalizeParams(params)
  });
}
var ZodMap = /* @__PURE__ */ $constructor("ZodMap", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodMap.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => mapProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
  inst.min = (...args) => inst.check(_minSize(...args));
  inst.nonempty = (params) => inst.check(_minSize(1, params));
  inst.max = (...args) => inst.check(_maxSize(...args));
  inst.size = (...args) => inst.check(_size(...args));
});
function map(keyType, valueType, params) {
  return new ZodMap({
    type: "map",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodSet = /* @__PURE__ */ $constructor("ZodSet", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodSet.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => setProcessor(inst, ctx, json2, params);
  inst.min = (...args) => inst.check(_minSize(...args));
  inst.nonempty = (params) => inst.check(_minSize(1, params));
  inst.max = (...args) => inst.check(_maxSize(...args));
  inst.size = (...args) => inst.check(_size(...args));
});
function set(valueType, params) {
  return new ZodSet({
    type: "set",
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => enumProcessor(inst, ctx, json2, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum2(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
function nativeEnum(entries, params) {
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => literalProcessor(inst, ctx, json2, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodFile = /* @__PURE__ */ $constructor("ZodFile", (inst, def) => {
  $ZodFile.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => fileProcessor(inst, ctx, json2, params);
  inst.min = (size, params) => inst.check(_minSize(size, params));
  inst.max = (size, params) => inst.check(_maxSize(size, params));
  inst.mime = (types, params) => inst.check(_mime(Array.isArray(types) ? types : [types], params));
});
function file(params) {
  return _file(ZodFile, params);
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => transformProcessor(inst, ctx, json2, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(util_exports.issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(util_exports.issue(_issue));
      }
    };
    const output2 = def.transform(payload.value, payload);
    if (output2 instanceof Promise) {
      return output2.then((output3) => {
        payload.value = output3;
        return payload;
      });
    }
    payload.value = output2;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullableProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
function nullish2(innerType) {
  return optional(nullable(innerType));
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => defaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default2(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => prefaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nonoptionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodSuccess = /* @__PURE__ */ $constructor("ZodSuccess", (inst, def) => {
  $ZodSuccess.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => successProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function success(innerType) {
  return new ZodSuccess({
    type: "success",
    innerType
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => catchProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch2(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : util_exports.constantCatch(catchValue)
  });
}
var ZodNaN = /* @__PURE__ */ $constructor("ZodNaN", (inst, def) => {
  $ZodNaN.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nanProcessor(inst, ctx, json2, params);
});
function nan(params) {
  return _nan(ZodNaN, params);
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => pipeProcessor(inst, ctx, json2, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodCodec = /* @__PURE__ */ $constructor("ZodCodec", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodCodec.init(inst, def);
});
function codec(in_, out, params) {
  return new ZodCodec({
    type: "pipe",
    in: in_,
    out,
    transform: params.decode,
    reverseTransform: params.encode
  });
}
function invertCodec(codec2) {
  const def = codec2._zod.def;
  return new ZodCodec({
    type: "pipe",
    in: def.out,
    out: def.in,
    transform: def.reverseTransform,
    reverseTransform: def.transform
  });
}
var ZodPreprocess = /* @__PURE__ */ $constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodPreprocess.init(inst, def);
});
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => readonlyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodTemplateLiteral = /* @__PURE__ */ $constructor("ZodTemplateLiteral", (inst, def) => {
  $ZodTemplateLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => templateLiteralProcessor(inst, ctx, json2, params);
});
function templateLiteral(parts, params) {
  return new ZodTemplateLiteral({
    type: "template_literal",
    parts,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => lazyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodPromise = /* @__PURE__ */ $constructor("ZodPromise", (inst, def) => {
  $ZodPromise.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => promiseProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function promise(innerType) {
  return new ZodPromise({
    type: "promise",
    innerType
  });
}
var ZodFunction = /* @__PURE__ */ $constructor("ZodFunction", (inst, def) => {
  $ZodFunction.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => functionProcessor(inst, ctx, json2, params);
});
function _function(params) {
  return new ZodFunction({
    type: "function",
    input: Array.isArray(params?.input) ? tuple(params?.input) : params?.input ?? array(unknown()),
    output: params?.output ?? unknown()
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => customProcessor(inst, ctx, json2, params);
});
function check(fn) {
  const ch = new $ZodCheck({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
var describe2 = describe;
var meta2 = meta;
var ZodInstanceOf = /* @__PURE__ */ $constructor("ZodInstanceOf", (inst, def) => {
  ZodCustom.init(inst, def);
}, {
  properties(shape, params) {
    return this.check(_properties(shape, params));
  }
});
function _instanceof(cls, params = {}) {
  const inst = new ZodInstanceOf({
    type: "custom",
    check: "custom",
    fn: (data) => data instanceof cls,
    abort: true,
    ...util_exports.normalizeParams(params)
  });
  inst._zod.bag.Class = cls;
  inst._zod.check = (payload) => {
    if (!(payload.value instanceof cls)) {
      payload.issues.push({
        code: "invalid_type",
        expected: cls.name,
        input: payload.value,
        inst,
        path: [...inst._zod.def.path ?? []]
      });
    }
  };
  return inst;
}
var stringbool = (...args) => _stringbool({
  Codec: ZodCodec,
  Boolean: ZodBoolean,
  String: ZodString
}, ...args);
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/compat.js
var ZodIssueCode = {
  invalid_type: "invalid_type",
  too_big: "too_big",
  too_small: "too_small",
  invalid_format: "invalid_format",
  not_multiple_of: "not_multiple_of",
  unrecognized_keys: "unrecognized_keys",
  invalid_union: "invalid_union",
  invalid_key: "invalid_key",
  invalid_element: "invalid_element",
  invalid_value: "invalid_value",
  custom: "custom"
};
function setErrorMap(map2) {
  config({
    customError: map2
  });
}
function getErrorMap() {
  return config().customError;
}
var ZodFirstPartyTypeKind;
/* @__PURE__ */ (function(ZodFirstPartyTypeKind2) {
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/iso.js
var iso_exports = {};
__export(iso_exports, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date3,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
function date3(params) {
  return _isoDate(ZodISODate, params);
}
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/from-json-schema.js
var z = {
  ...schemas_exports2,
  ...checks_exports2,
  iso: iso_exports
};
var RECOGNIZED_KEYS = /* @__PURE__ */ new Set([
  // Schema identification
  "$schema",
  "$ref",
  "$defs",
  "definitions",
  // Core schema keywords
  "$id",
  "id",
  "$comment",
  "$anchor",
  "$vocabulary",
  "$dynamicRef",
  "$dynamicAnchor",
  // Type
  "type",
  "enum",
  "const",
  // Composition
  "anyOf",
  "oneOf",
  "allOf",
  "not",
  // Object
  "properties",
  "required",
  "additionalProperties",
  "patternProperties",
  "propertyNames",
  "minProperties",
  "maxProperties",
  // Array
  "items",
  "prefixItems",
  "additionalItems",
  "minItems",
  "maxItems",
  "uniqueItems",
  "contains",
  "minContains",
  "maxContains",
  // String
  "minLength",
  "maxLength",
  "pattern",
  "format",
  // Number
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  // Already handled metadata
  "description",
  "default",
  // Content
  "contentEncoding",
  "contentMediaType",
  "contentSchema",
  // Unsupported (error-throwing)
  "unevaluatedItems",
  "unevaluatedProperties",
  "if",
  "then",
  "else",
  "dependentSchemas",
  "dependentRequired",
  // OpenAPI
  "nullable",
  "readOnly"
]);
function detectVersion(schema, defaultTarget) {
  const $schema = schema.$schema;
  if ($schema === "https://json-schema.org/draft/2020-12/schema") {
    return "draft-2020-12";
  }
  if ($schema === "http://json-schema.org/draft-07/schema#") {
    return "draft-7";
  }
  if ($schema === "http://json-schema.org/draft-04/schema#") {
    return "draft-4";
  }
  return defaultTarget ?? "draft-2020-12";
}
function applyMinItems(items, minItems) {
  return items.map((item, index) => index < minItems ? item : item.optional());
}
function decodeJSONPointerSegment(segment) {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}
function resolveRef(ref, ctx) {
  if (!ref.startsWith("#")) {
    throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  }
  const path = ref.slice(1).split("/").filter(Boolean);
  if (path.length === 0) {
    return ctx.rootSchema;
  }
  const defsKey = ctx.version === "draft-2020-12" ? "$defs" : "definitions";
  if (path[0] === defsKey) {
    const key = path[1] === void 0 ? void 0 : decodeJSONPointerSegment(path[1]);
    if (!key || !ctx.defs[key]) {
      throw new Error(`Reference not found: ${ref}`);
    }
    return ctx.defs[key];
  }
  throw new Error(`Reference not found: ${ref}`);
}
function checkObjectGuards(objectSchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const value = payload.value;
    if (typeof value !== "object" || value === null || Array.isArray(value))
      return;
    const keys = Object.getOwnPropertyNames(value);
    if (guards.minProperties !== void 0 && keys.length < guards.minProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_small",
        minimum: guards.minProperties,
        inclusive: true,
        message: `Too small: expected object to have >=${guards.minProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.maxProperties !== void 0 && keys.length > guards.maxProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_big",
        maximum: guards.maxProperties,
        inclusive: true,
        message: `Too big: expected object to have <=${guards.maxProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.keySchema) {
      for (const key of keys) {
        const result = guards.keySchema.safeParse(key);
        if (result.success)
          continue;
        payload.issues.push({
          code: "invalid_key",
          origin: "record",
          issues: result.error.issues,
          input: key,
          path: [key],
          continue: true
        });
      }
    }
  });
  return guard.pipe(objectSchema);
}
function canonicalKey(value, seen) {
  if (value === null)
    return "z";
  const type = typeof value;
  if (type !== "object") {
    if (type === "number" && Number.isNaN(value))
      return null;
    const raw = String(value);
    return `${type[0]}${raw.length}:${raw}`;
  }
  if (seen.has(value))
    return null;
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      const parts2 = [];
      for (const item of value) {
        const key = canonicalKey(item, seen);
        if (key === null)
          return null;
        parts2.push(key);
      }
      return `a${parts2.length}:[${parts2.join(",")}]`;
    }
    const keys = Object.keys(value).sort();
    const parts = [];
    for (const k of keys) {
      const key = canonicalKey(value[k], seen);
      if (key === null)
        return null;
      parts.push(`${k.length}:${k}=${key}`);
    }
    return `o${parts.length}:{${parts.join(",")}}`;
  } finally {
    seen.delete(value);
  }
}
var SCHEMA_KEYWORDS = /* @__PURE__ */ new Set([
  "items",
  "prefixItems",
  "additionalItems",
  "additionalProperties",
  "contains",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
  "allOf",
  "anyOf",
  "oneOf",
  "unevaluatedItems",
  "unevaluatedProperties",
  "contentSchema"
]);
var SCHEMA_MAP_KEYWORDS = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "dependentSchemas",
  "dependencies",
  "$defs",
  "definitions"
]);
function containsRef(value) {
  if (typeof value !== "object" || value === null)
    return false;
  if (Array.isArray(value))
    return value.some(containsRef);
  if (typeof value.$ref === "string")
    return true;
  return Object.entries(value).some(([key, sub]) => {
    if (SCHEMA_KEYWORDS.has(key))
      return containsRef(sub);
    if (!SCHEMA_MAP_KEYWORDS.has(key) || typeof sub !== "object" || sub === null)
      return false;
    return Object.values(sub).some(containsRef);
  });
}
function plural(n) {
  return n === 1 ? "element" : "elements";
}
function checkArrayGuards(arraySchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const items = payload.value;
    if (!Array.isArray(items))
      return;
    if (guards.uniqueItems === true) {
      const firstSeen = /* @__PURE__ */ new Map();
      for (let i = 0; i < items.length; i++) {
        const key = canonicalKey(items[i], /* @__PURE__ */ new Set());
        if (key === null)
          continue;
        const first = firstSeen.get(key);
        if (first === void 0) {
          firstSeen.set(key, i);
          continue;
        }
        payload.issues.push({
          code: "custom",
          message: `Array items must be unique: element at index ${i} duplicates the one at index ${first}`,
          input: items,
          path: [i],
          continue: true
        });
      }
    }
    if (guards.containsSchema) {
      const minContains = guards.minContains ?? 1;
      const ceiling = guards.maxContains !== void 0 ? guards.maxContains + 1 : Number.POSITIVE_INFINITY;
      let matches = 0;
      for (const item of items) {
        if (guards.containsSchema.safeParse(item).success && ++matches >= ceiling)
          break;
      }
      if (matches < minContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at least ${minContains} matching ${plural(minContains)}; found ${matches}`,
          input: items,
          continue: true
        });
      }
      if (guards.maxContains !== void 0 && matches > guards.maxContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at most ${guards.maxContains} matching ${plural(guards.maxContains)}`,
          input: items,
          continue: true
        });
      }
    }
  });
  return guard.pipe(arraySchema);
}
function getTupleRest(restSchema, ctx) {
  if (restSchema === false) {
    return void 0;
  }
  if (restSchema === void 0 || restSchema === true) {
    return z.any();
  }
  return convertSchema(restSchema, ctx);
}
var fullTime = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function convertBaseSchema(schema, ctx) {
  if (schema.not !== void 0) {
    if (typeof schema.not === "object" && Object.keys(schema.not).length === 0) {
      return z.never();
    }
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (schema.unevaluatedItems !== void 0) {
    throw new Error("unevaluatedItems is not supported");
  }
  if (schema.unevaluatedProperties !== void 0) {
    throw new Error("unevaluatedProperties is not supported");
  }
  if (schema.if !== void 0 || schema.then !== void 0 || schema.else !== void 0) {
    throw new Error("Conditional schemas (if/then/else) are not supported");
  }
  if (schema.dependentSchemas !== void 0 || schema.dependentRequired !== void 0) {
    throw new Error("dependentSchemas and dependentRequired are not supported");
  }
  if (schema.$ref) {
    const refPath = schema.$ref;
    if (ctx.refs.has(refPath)) {
      return ctx.refs.get(refPath);
    }
    if (ctx.processing.has(refPath)) {
      return z.lazy(() => {
        if (!ctx.refs.has(refPath)) {
          throw new Error(`Circular reference not resolved: ${refPath}`);
        }
        return ctx.refs.get(refPath);
      });
    }
    ctx.processing.add(refPath);
    const resolved = resolveRef(refPath, ctx);
    const zodSchema2 = convertSchema(resolved, ctx);
    ctx.refs.set(refPath, zodSchema2);
    ctx.processing.delete(refPath);
    return zodSchema2;
  }
  if (schema.enum !== void 0) {
    const enumValues = schema.enum;
    if (ctx.version === "openapi-3.0" && schema.nullable === true && enumValues.length === 1 && enumValues[0] === null) {
      return z.null();
    }
    if (enumValues.length === 0) {
      return z.never();
    }
    if (enumValues.length === 1) {
      return z.literal(enumValues[0]);
    }
    if (enumValues.every((v) => typeof v === "string")) {
      return z.enum(enumValues);
    }
    const literalSchemas = enumValues.map((v) => z.literal(v));
    if (literalSchemas.length < 2) {
      return literalSchemas[0];
    }
    return z.union([literalSchemas[0], literalSchemas[1], ...literalSchemas.slice(2)]);
  }
  if (schema.const !== void 0) {
    return z.literal(schema.const);
  }
  const type = schema.type;
  if (Array.isArray(type)) {
    const typeSchemas = type.map((t) => {
      const typeSchema = { ...schema, type: t };
      return convertBaseSchema(typeSchema, ctx);
    });
    if (typeSchemas.length === 0) {
      return z.never();
    }
    if (typeSchemas.length === 1) {
      return typeSchemas[0];
    }
    return z.union(typeSchemas);
  }
  if (!type) {
    return z.any();
  }
  let zodSchema;
  switch (type) {
    case "string": {
      let stringSchema = z.string();
      if (schema.format) {
        const format = schema.format;
        if (format === "email") {
          stringSchema = stringSchema.check(z.email());
        } else if (format === "uri" || format === "uri-reference") {
          stringSchema = stringSchema.check(z.url());
        } else if (format === "uuid" || format === "guid") {
          stringSchema = stringSchema.check(z.uuid());
        } else if (format === "date-time") {
          stringSchema = stringSchema.check(z.iso.datetime({ offset: true }));
        } else if (format === "date") {
          stringSchema = stringSchema.check(z.iso.date());
        } else if (format === "time") {
          stringSchema = stringSchema.check(z.regex(fullTime));
        } else if (format === "duration") {
          stringSchema = stringSchema.check(z.iso.duration());
        } else if (format === "hostname") {
          stringSchema = stringSchema.check(z.hostname());
        } else if (format === "ipv4") {
          stringSchema = stringSchema.check(z.ipv4());
        } else if (format === "ipv6") {
          stringSchema = stringSchema.check(z.ipv6());
        } else if (format === "mac") {
          stringSchema = stringSchema.check(z.mac());
        } else if (format === "cidr") {
          stringSchema = stringSchema.check(z.cidrv4());
        } else if (format === "cidr-v6") {
          stringSchema = stringSchema.check(z.cidrv6());
        } else if (format === "base64") {
          stringSchema = stringSchema.check(z.base64());
        } else if (format === "base64url") {
          stringSchema = stringSchema.check(z.base64url());
        } else if (format === "e164") {
          stringSchema = stringSchema.check(z.e164());
        } else if (format === "credit_card") {
          stringSchema = stringSchema.check(z.creditCard());
        } else if (format === "iban") {
          stringSchema = stringSchema.check(z.iban());
        } else if (format === "jwt") {
          stringSchema = stringSchema.check(z.jwt());
        } else if (format === "emoji") {
          stringSchema = stringSchema.check(z.emoji());
        } else if (format === "nanoid") {
          stringSchema = stringSchema.check(z.nanoid());
        } else if (format === "cuid") {
          stringSchema = stringSchema.check(z.cuid());
        } else if (format === "cuid2") {
          stringSchema = stringSchema.check(z.cuid2());
        } else if (format === "ulid") {
          stringSchema = stringSchema.check(z.ulid());
        } else if (format === "xid") {
          stringSchema = stringSchema.check(z.xid());
        } else if (format === "ksuid") {
          stringSchema = stringSchema.check(z.ksuid());
        }
      }
      if (typeof schema.minLength === "number") {
        stringSchema = stringSchema.min(schema.minLength);
      }
      if (typeof schema.maxLength === "number") {
        stringSchema = stringSchema.max(schema.maxLength);
      }
      if (schema.pattern) {
        stringSchema = stringSchema.regex(new RegExp(schema.pattern));
      }
      zodSchema = stringSchema;
      break;
    }
    case "number":
    case "integer": {
      let numberSchema = type === "integer" ? z.number().int() : z.number();
      if (typeof schema.minimum === "number" && schema.exclusiveMinimum !== true) {
        numberSchema = numberSchema.min(schema.minimum);
      }
      if (typeof schema.maximum === "number" && schema.exclusiveMaximum !== true) {
        numberSchema = numberSchema.max(schema.maximum);
      }
      if (typeof schema.exclusiveMinimum === "number") {
        numberSchema = numberSchema.gt(schema.exclusiveMinimum);
      } else if (schema.exclusiveMinimum === true && typeof schema.minimum === "number") {
        numberSchema = numberSchema.gt(schema.minimum);
      }
      if (typeof schema.exclusiveMaximum === "number") {
        numberSchema = numberSchema.lt(schema.exclusiveMaximum);
      } else if (schema.exclusiveMaximum === true && typeof schema.maximum === "number") {
        numberSchema = numberSchema.lt(schema.maximum);
      }
      if (typeof schema.multipleOf === "number") {
        numberSchema = numberSchema.multipleOf(schema.multipleOf);
      }
      zodSchema = numberSchema;
      break;
    }
    case "boolean": {
      zodSchema = z.boolean();
      break;
    }
    case "null": {
      zodSchema = z.null();
      break;
    }
    case "object": {
      const shape = {};
      const properties = schema.properties || {};
      const requiredSet = new Set(schema.required || []);
      const additionalSchema = typeof schema.additionalProperties === "object" ? convertSchema(schema.additionalProperties, ctx) : void 0;
      for (const [key, propSchema] of Object.entries(properties)) {
        const propZodSchema = convertSchema(propSchema, ctx);
        assignProp(shape, key, requiredSet.has(key) ? propZodSchema : propZodSchema.optional());
      }
      if (schema.patternProperties) {
        const patternProps = schema.patternProperties;
        const patternKeys = Object.keys(patternProps);
        const looseRecords = [];
        for (const pattern of patternKeys) {
          const patternValue = convertSchema(patternProps[pattern], ctx);
          const keySchema = z.string().regex(new RegExp(pattern));
          looseRecords.push(z.looseRecord(keySchema, patternValue));
        }
        const schemasToIntersect = [];
        if (Object.keys(shape).length > 0) {
          schemasToIntersect.push(z.object(shape).passthrough());
        }
        schemasToIntersect.push(...looseRecords);
        if (schemasToIntersect.length === 0) {
          zodSchema = z.object({}).passthrough();
        } else if (schemasToIntersect.length === 1) {
          zodSchema = schemasToIntersect[0];
        } else {
          let result = z.intersection(schemasToIntersect[0], schemasToIntersect[1]);
          for (let i = 2; i < schemasToIntersect.length; i++) {
            result = z.intersection(result, schemasToIntersect[i]);
          }
          zodSchema = result;
        }
        if (schema.additionalProperties === false) {
          const propertyKeys = Object.keys(shape);
          const patterns = patternKeys.map((p) => new RegExp(p));
          const basePatternSchema = zodSchema;
          zodSchema = zodSchema.check((payload) => {
            if (!isPlainObject(payload.value))
              return;
            const unrecognized = [];
            for (const key of Object.keys(payload.value)) {
              if (propertyKeys.includes(key))
                continue;
              if (patterns.some((regex) => regex.test(key)))
                continue;
              unrecognized.push(key);
            }
            if (unrecognized.length) {
              payload.issues.push({
                code: "unrecognized_keys",
                keys: unrecognized,
                input: payload.value,
                inst: basePatternSchema
              });
            }
          });
        }
      } else {
        const objectSchema = z.object(shape);
        if (schema.additionalProperties === false) {
          zodSchema = objectSchema.strict();
        } else if (additionalSchema) {
          zodSchema = objectSchema.catchall(additionalSchema);
        } else {
          zodSchema = objectSchema.passthrough();
        }
      }
      const hasKeyGuard = schema.propertyNames !== void 0 && schema.propertyNames !== true;
      const minProperties = typeof schema.minProperties === "number" ? schema.minProperties : void 0;
      const maxProperties = typeof schema.maxProperties === "number" ? schema.maxProperties : void 0;
      if (hasKeyGuard || minProperties !== void 0 || maxProperties !== void 0) {
        let keySchema;
        if (hasKeyGuard) {
          const keyJSONSchema = typeof schema.propertyNames === "object" && schema.propertyNames.type === void 0 ? { type: "string", ...schema.propertyNames } : schema.propertyNames;
          keySchema = convertSchema(keyJSONSchema, ctx);
        }
        zodSchema = checkObjectGuards(zodSchema, { keySchema, minProperties, maxProperties });
      }
      break;
    }
    case "array": {
      const prefixItems = schema.prefixItems;
      const items = schema.items;
      if (prefixItems && Array.isArray(prefixItems)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = prefixItems.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = !Array.isArray(items) ? getTupleRest(items, ctx) : void 0;
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (Array.isArray(items)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = items.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = getTupleRest(schema.additionalItems, ctx);
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (items !== void 0) {
        const element = convertSchema(items, ctx);
        let arraySchema = z.array(element);
        if (typeof schema.minItems === "number") {
          arraySchema = arraySchema.min(schema.minItems);
        }
        if (typeof schema.maxItems === "number") {
          arraySchema = arraySchema.max(schema.maxItems);
        }
        zodSchema = arraySchema;
      } else {
        zodSchema = z.array(z.any());
      }
      if (schema.uniqueItems === true || schema.contains !== void 0) {
        zodSchema = checkArrayGuards(zodSchema, {
          uniqueItems: schema.uniqueItems === true,
          containsSchema: schema.contains !== void 0 ? convertSchema(schema.contains, ctx) : void 0,
          minContains: typeof schema.minContains === "number" ? schema.minContains : void 0,
          maxContains: typeof schema.maxContains === "number" ? schema.maxContains : void 0
        });
      }
      break;
    }
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
  return zodSchema;
}
function convertSchema(schema, ctx) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let baseSchema = convertBaseSchema(schema, ctx);
  const hasExplicitType = schema.type || schema.enum !== void 0 || schema.const !== void 0;
  if (schema.anyOf && Array.isArray(schema.anyOf)) {
    const options = schema.anyOf.map((s) => convertSchema(s, ctx));
    const anyOfUnion = z.union(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, anyOfUnion) : anyOfUnion;
  }
  if (schema.oneOf && Array.isArray(schema.oneOf)) {
    const options = schema.oneOf.map((s) => convertSchema(s, ctx));
    const oneOfUnion = z.xor(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, oneOfUnion) : oneOfUnion;
  }
  if (schema.allOf && Array.isArray(schema.allOf)) {
    if (schema.allOf.length === 0) {
      baseSchema = hasExplicitType ? baseSchema : z.any();
    } else {
      let result = hasExplicitType ? baseSchema : convertSchema(schema.allOf[0], ctx);
      const startIdx = hasExplicitType ? 0 : 1;
      for (let i = startIdx; i < schema.allOf.length; i++) {
        result = z.intersection(result, convertSchema(schema.allOf[i], ctx));
      }
      baseSchema = result;
    }
  }
  if (schema.nullable === true && ctx.version === "openapi-3.0") {
    baseSchema = z.nullable(baseSchema);
  }
  if (schema.readOnly === true) {
    baseSchema = z.readonly(baseSchema);
  }
  if (schema.default !== void 0) {
    baseSchema = baseSchema.default(schema.default);
  }
  const extraMeta = {};
  const coreMetadataKeys = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const key of coreMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  const contentMetadataKeys = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const key of contentMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "object" && schema.$ref === void 0) {
    if (schema.propertyNames !== void 0 && !containsRef(schema.propertyNames)) {
      extraMeta.propertyNames = schema.propertyNames;
    }
    for (const key of ["minProperties", "maxProperties"]) {
      if (schema[key] !== void 0)
        extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "array" && schema.$ref === void 0) {
    if (schema.contains !== void 0 && !containsRef(schema.contains)) {
      extraMeta.contains = schema.contains;
    }
    for (const key of ["uniqueItems", "minContains", "maxContains"]) {
      if (schema[key] !== void 0)
        extraMeta[key] = schema[key];
    }
  }
  for (const key of Object.keys(schema)) {
    if (!RECOGNIZED_KEYS.has(key)) {
      assignProp(extraMeta, key, schema[key]);
    }
  }
  if (Object.keys(extraMeta).length > 0) {
    ctx.registry.add(baseSchema, extraMeta);
  }
  if (schema.description) {
    baseSchema = baseSchema.describe(schema.description);
  }
  return baseSchema;
}
function fromJSONSchema(schema, params) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let normalized;
  try {
    normalized = JSON.parse(JSON.stringify(schema));
  } catch {
    throw new Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
  }
  const version2 = detectVersion(normalized, params?.defaultTarget);
  const defs = normalized.$defs || normalized.definitions || {};
  const ctx = {
    version: version2,
    defs,
    refs: /* @__PURE__ */ new Map(),
    processing: /* @__PURE__ */ new Set(),
    rootSchema: normalized,
    registry: params?.registry ?? globalRegistry
  };
  return convertSchema(normalized, ctx);
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/visit.js
var RESOLVING = /* @__PURE__ */ Symbol("z.visit/resolving");
function visit(schema, fnOrHandlers) {
  const fn = typeof fnOrHandlers === "function" ? fnOrHandlers : (node2, rewritten) => {
    const h = fnOrHandlers[node2._zod.def.type];
    return h ? h(node2, rewritten) : node2;
  };
  const cache = /* @__PURE__ */ new Map();
  function run3(s) {
    const cached2 = cache.get(s);
    if (cached2 === RESOLVING) {
      return new $ZodLazy({
        type: "lazy",
        getter: () => cache.get(s)
      });
    }
    if (cached2 !== void 0)
      return cached2;
    cache.set(s, RESOLVING);
    const inner = mapInner(s);
    const mapped = fn(inner, inner !== s);
    cache.set(s, mapped);
    return mapped;
  }
  function mapInner(s) {
    const def = s._zod.def;
    const kind = def.type;
    switch (kind) {
      case "object": {
        const oldShape = def.shape;
        const keys = Object.keys(oldShape);
        let changed = false;
        const newShape = {};
        for (const k of keys) {
          const mapped = run3(oldShape[k]);
          if (mapped !== oldShape[k])
            changed = true;
          newShape[k] = mapped;
        }
        let newCatchall = def.catchall;
        if (def.catchall) {
          newCatchall = run3(def.catchall);
          if (newCatchall !== def.catchall)
            changed = true;
        }
        return changed ? clone(s, { ...def, shape: newShape, catchall: newCatchall }) : s;
      }
      case "array": {
        const mapped = run3(def.element);
        return mapped === def.element ? s : clone(s, { ...def, element: mapped });
      }
      case "tuple": {
        const oldItems = def.items;
        let changed = false;
        const newItems = [];
        for (const item of oldItems) {
          const mapped = run3(item);
          if (mapped !== item)
            changed = true;
          newItems.push(mapped);
        }
        let newRest = def.rest;
        if (def.rest) {
          newRest = run3(def.rest);
          if (newRest !== def.rest)
            changed = true;
        }
        return changed ? clone(s, { ...def, items: newItems, rest: newRest }) : s;
      }
      case "record":
      case "map": {
        const newKey = run3(def.keyType);
        const newVal = run3(def.valueType);
        return newKey === def.keyType && newVal === def.valueType ? s : clone(s, { ...def, keyType: newKey, valueType: newVal });
      }
      case "set": {
        const newVal = run3(def.valueType);
        return newVal === def.valueType ? s : clone(s, { ...def, valueType: newVal });
      }
      case "union": {
        const oldOptions = def.options;
        let changed = false;
        const newOptions = [];
        for (const opt of oldOptions) {
          const mapped = run3(opt);
          if (mapped !== opt)
            changed = true;
          newOptions.push(mapped);
        }
        return changed ? clone(s, { ...def, options: newOptions }) : s;
      }
      case "intersection": {
        const newLeft = run3(def.left);
        const newRight = run3(def.right);
        return newLeft === def.left && newRight === def.right ? s : clone(s, { ...def, left: newLeft, right: newRight });
      }
      case "optional":
      case "nullable":
      case "default":
      case "prefault":
      case "catch":
      case "readonly":
      case "nonoptional":
      case "promise":
      case "success": {
        const newInner = run3(def.innerType);
        return newInner === def.innerType ? s : clone(s, { ...def, innerType: newInner });
      }
      case "pipe": {
        const newIn = run3(def.in);
        const newOut = run3(def.out);
        return newIn === def.in && newOut === def.out ? s : clone(s, { ...def, in: newIn, out: newOut });
      }
      case "function": {
        const newInput = run3(def.input);
        const newOutput = run3(def.output);
        return newInput === def.input && newOutput === def.output ? s : clone(s, { ...def, input: newInput, output: newOutput });
      }
      case "lazy": {
        const original = def.getter;
        const { _cachedInner, ...rest } = def;
        return clone(s, { ...rest, getter: () => run3(original()) });
      }
      // A leaf by choice: `parts` are regex fragments, not data positions.
      case "template_literal":
      // Leaves.
      case "string":
      case "number":
      case "int":
      case "boolean":
      case "bigint":
      case "symbol":
      case "undefined":
      case "null":
      case "void":
      case "never":
      case "any":
      case "unknown":
      case "date":
      case "nan":
      case "enum":
      case "literal":
      case "file":
      case "transform":
      case "custom":
        return s;
      default: {
        kind;
        return s;
      }
    }
  }
  return run3(schema);
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/deep-partial.js
function deepPartial(schema) {
  return visit(schema, {
    object: (s) => s.partial(),
    // Every partialed option now admits `undefined`, which the constructor rejects as a duplicate.
    union: (s) => {
      const def = s._zod.def;
      return def.discriminator === void 0 ? s : union(def.options);
    }
  });
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/in-out.js
function withChecks(side, checks) {
  if (!checks?.length)
    return side;
  const def = side._zod.def;
  return clone(side, mergeDefs(def, { checks: [...def.checks ?? [], ...checks] }), { parent: true });
}
function outSide(def) {
  return withChecks(def.out, def.checks);
}
function inSide(def) {
  return def.in._zod.traits.has("$ZodTransform") ? outSide(def) : def.in;
}
function input(schema) {
  return visit(schema, {
    pipe: (s) => inSide(s._zod.def),
    // A default value belongs to the output side, so a rewritten inner type leaves it stranded. `.default()` widens the declared input type with `undefined`, and `optional` is what carries that across.
    default: (s, rewritten) => rewritten ? optional(s._zod.def.innerType) : s,
    // A catch value is output-side too, but `.catch()` leaves the declared input type alone, so the inner schema stands on its own.
    catch: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}
function output(schema) {
  return visit(schema, {
    pipe: (s) => outSide(s._zod.def),
    // A prefault value is fed through the schema, which makes it input-side, so a rewritten inner type leaves it stranded.
    prefault: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}

// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/coerce.js
var coerce_exports = {};
__export(coerce_exports, {
  bigint: () => bigint3,
  boolean: () => boolean3,
  date: () => date4,
  number: () => number3,
  string: () => string3
});
function string3(params) {
  return _coercedString(ZodString, params);
}
function number3(params) {
  return _coercedNumber(ZodNumber, params);
}
function boolean3(params) {
  return _coercedBoolean(ZodBoolean, params);
}
function bigint3(params) {
  return _coercedBigint(ZodBigInt, params);
}
function date4(params) {
  return _coercedDate(ZodDate, params);
}

// ../shared/dist/ingest.js
var ingestChunk = external_exports.object({
  turn_index: external_exports.number().int().nonnegative(),
  user_content: external_exports.string(),
  assistant_content: external_exports.string(),
  // ISO 8601 instant; offsets accepted, normalized to UTC by the engine and
  // clamped against absurd future values before becoming created_at.
  timestamp: external_exports.string().datetime({ offset: true })
});
var ingestRequest = external_exports.object({
  repo_url: external_exports.string().min(1),
  hostname: external_exports.string().min(1),
  session_id: external_exports.string().min(1),
  chunks: external_exports.array(ingestChunk).min(1)
});
var ingestResponse = external_exports.object({
  synced: external_exports.number().int().nonnegative(),
  // Optional advisory floor (spec §10): the minimum supported client version.
  // When set and the client is older, the CLI prints a one-time update advisory.
  // Omitted entirely when no floor is configured.
  min_version: external_exports.string().min(1).optional(),
  // Phase 5b: why a synced:0 no-op was returned (storage cap reached, the tenant's
  // Pro-tier maximum storage size was reached, or the tenant is suspended). The CLI
  // surfaces this once and keeps its buffer. Absent on success.
  // "migrating" = a residency migration is in flight; ingest is frozen. The CLI treats every
  // one of these identically: KEEP THE BUFFER, surface once, do not retry-spin. So a freeze
  // needs no new client contract - the chunks simply land in the NEW region on the next sync
  // after the move completes.
  reason: external_exports.enum(["storage_cap", "storage_limit", "suspended", "migrating"]).optional()
});
var misdirectedResponse = external_exports.object({
  error: external_exports.string(),
  region: external_exports.string().min(1).nullable().optional()
});
var INGEST_MAX_BATCH_BYTES = 6 * 1024 * 1024;
var INGEST_BODY_LIMIT_BYTES = 8 * 1024 * 1024;

// ../shared/dist/redaction.js
var REDACTED = "[REDACTED_SECRET]";
var START = String.raw`(?:(?<!\w)|(?<=\\[nrt]|(?:\x1b|\\u001b)\[[\d;]{0,10}m|%[0-9A-Fa-f]{2}))`;
var WORD = /[A-Za-z0-9]/;
var TOKEN = /[\w-]/;
var BASE64 = /[A-Za-z0-9+/=]/;
var BEARER = /[\w.~+/=-]/;
function extend2(text, from, kind) {
  let end = from;
  while (end < text.length && kind.test(text[end]))
    end++;
  return end;
}
var RULES = [
  { start: /(?:AKIA|ASIA)[0-9A-Z]{16}\b/ },
  // AWS
  { start: /gh[posru]_[A-Za-z0-9]{36}/, rest: WORD },
  // GitHub
  { start: /github_pat_\w{36}/, rest: /\w/ },
  // GitHub, fine-grained
  { start: /glpat-[\w-]{20}/, rest: TOKEN },
  // GitLab
  { start: /xox[baprs]-[A-Za-z0-9-]{10}/, rest: /[A-Za-z0-9-]/ },
  // Slack
  { start: /AIza[\w-]{35}/ },
  // Google
  { start: /sk-[\w-]{20}/, rest: TOKEN },
  // OpenAI, Anthropic
  { start: /[rs]k_(?:live|test)_[A-Za-z0-9]{16}/, rest: WORD },
  // Stripe
  { start: /whsec_[A-Za-z0-9+/=]{24}/, rest: BASE64 },
  // webhook signing
  { start: /[Bb]earer\s{1,200}[\w.-]{20}/, rest: BEARER },
  { start: /[Bb]earer\s{1,200}[\w.~+/-]{20}/, rest: BEARER, accept: looksRandom }
].map((rule) => ({ ...rule, start: new RegExp(START + `(?:${rule.start.source})`, "g") }));
function looksMixed(text) {
  return /[a-z]/.test(text) && /[A-Z]/.test(text) && /\d/.test(text);
}
function looksRandom(credential) {
  if (credential.endsWith("="))
    return true;
  return credential.slice(0, 500).split(/[/.+~\s=-]/).some((part) => part.length >= 8 && looksMixed(part) && /\d\D*\d/.test(part));
}
function redactRule(text, { start, rest, accept }) {
  let out = "";
  let from = 0;
  start.lastIndex = 0;
  for (let m = start.exec(text); m; m = start.exec(text)) {
    const end = rest ? extend2(text, start.lastIndex, rest) : start.lastIndex;
    start.lastIndex = end;
    if (accept && !accept(text.slice(m.index, end)))
      continue;
    out += text.slice(from, m.index) + REDACTED;
    from = end;
  }
  return out + text.slice(from);
}
var JWT_START = new RegExp(START, "y");
function redactJwts(text) {
  let out = "";
  let from = 0;
  for (let at = text.indexOf("eyJ"); at !== -1; ) {
    JWT_START.lastIndex = at;
    let next = at + 3;
    if (text[at - 1] === "_" || JWT_START.test(text)) {
      const header = extend2(text, at + 3, TOKEN);
      const payload = text[header] === "." ? extend2(text, header + 1, TOKEN) : header;
      const signature = text[payload] === "." ? extend2(text, payload + 1, TOKEN) : payload;
      next = header;
      if (header > at + 3 && payload > header + 1 && signature > payload + 1) {
        out += text.slice(from, at) + REDACTED;
        from = next = signature;
      }
    }
    at = text.indexOf("eyJ", next);
  }
  return out + text.slice(from);
}
var KEY_EDGE = /-----(BEGIN|END) (?:[A-Z]{1,20} ){0,3}PRIVATE KEY(?: BLOCK)?-----/g;
var CLOSE = 3e3;
var KEY_TEXT = 60;
var KEY_LINE = 40;
var HEADERS = 300;
var BETWEEN_LINES = 40;
var OTHER_KEY = /-----BEGIN|\b(?:ssh|ecdsa)-/;
var LAST_LINE = /[ \t\r"',+]{0,6}(?:\n|\\{1,8}[nrt])(?:\s|\\+[nrt]|[>|+"',-]|\d{1,6}\t){0,12}[A-Za-z0-9+/]{1,39}(?:={1,2}|(?=["'\\\r\n]|$))/y;
function keyTexts(text, from, to) {
  const spans = [];
  for (let at = from; at < to; ) {
    const end = Math.min(extend2(text, at, BASE64), to);
    if (end - at >= KEY_LINE) {
      const last = spans.at(-1);
      if (last && at - last.end <= BETWEEN_LINES) {
        last.end = end;
        last.chars += end - at;
      } else
        spans.push({ start: at, end, chars: end - at });
    }
    at = Math.max(end, at + 1);
  }
  return spans;
}
function isKeyText(text, { start, end }) {
  const sample = text.slice(start, Math.min(end, start + 500));
  return looksMixed(sample) && (sample.split("/").length - 1) * 12 < sample.length;
}
function mayHoldKey(text, from, to, spans) {
  const body = text.slice(from, to);
  if (body.includes(REDACTED))
    return false;
  if (body.length <= CLOSE)
    return true;
  const keyText = spans.filter((span) => text[span.end - 1] !== "=" && isKeyText(text, span));
  if (keyText.reduce((sum, span) => sum + span.chars, 0) >= KEY_TEXT * 2)
    return true;
  return spans.length === 0 && [/[A-Z]/g, /[a-z]/g].every((letters) => (body.match(letters) ?? []).length * 7 >= body.length);
}
function keySpans(text, begin, end) {
  const from = begin ? begin.index + begin[0].length : 0;
  const to = end ? end.index : text.length;
  const opens = begin?.[1] === "BEGIN";
  const closes = end?.[1] === "END";
  if (!opens && !closes)
    return [];
  const spans = keyTexts(text, from, to);
  if (opens && closes && mayHoldKey(text, from, to, spans))
    return [[begin.index, to + end[0].length]];
  const found = [];
  const isCutKey = (span) => span.chars >= KEY_TEXT && isKeyText(text, span);
  const first = spans[0];
  if (opens && first && first.start - from <= HEADERS && isCutKey(first) && !OTHER_KEY.test(text.slice(from, first.start))) {
    LAST_LINE.lastIndex = first.end;
    found.push([begin.index, LAST_LINE.test(text) ? LAST_LINE.lastIndex : first.end]);
  }
  const last = spans.at(-1);
  if (closes && last && !(last === first && found.length) && to - last.end <= BETWEEN_LINES && isCutKey(last)) {
    found.push([last.start, to + end[0].length]);
  }
  return found;
}
function redactPrivateKeys(text) {
  const edges = [...text.matchAll(KEY_EDGE)];
  if (edges.length === 0)
    return text;
  let out = "";
  let from = 0;
  for (let i = 0; i <= edges.length; i++) {
    for (const [start, end] of keySpans(text, edges[i - 1], edges[i])) {
      out += text.slice(from, start) + REDACTED;
      from = end;
    }
  }
  return out + text.slice(from);
}
function redactSecrets(text) {
  return RULES.reduce(redactRule, redactJwts(redactPrivateKeys(text)));
}

// ../shared/dist/repo-url.js
function canonicalizeRepoUrl(raw) {
  let s = raw.trim();
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
  const firstSlash = s.indexOf("/");
  const authorityEnd = firstSlash === -1 ? s.length : firstSlash;
  const at = s.lastIndexOf("@", authorityEnd);
  if (at !== -1)
    s = s.slice(at + 1);
  const colon = s.indexOf(":");
  if (colon !== -1 && s.indexOf("/") > colon) {
    const after = s.slice(colon + 1);
    if (!/^\d+(\/|$)/.test(after)) {
      s = s.slice(0, colon) + "/" + after;
    }
  }
  const slash = s.indexOf("/");
  let host = slash === -1 ? s : s.slice(0, slash);
  let path = slash === -1 ? "" : s.slice(slash);
  host = host.replace(/:\d+$/, "");
  host = host.toLowerCase();
  path = path.replace(/\/+$/, "").replace(/\.git$/, "");
  return host + path;
}

// ../shared/dist/node-runtime.js
var NODE_PIN = "24.24.0";
var PLUGIN_DATA_DIR_NAME = "granthiaai-client-granthiaai";
var RUNTIME_DIR_NAME = "runtime";
var NODE_ARTIFACTS = {
  "darwin-arm64": {
    file: `node-v${NODE_PIN}-darwin-arm64.tar.gz`,
    sha256: "a729e07b7a04780eaf657544ab0a6d6c25a64a06f835cbc4caf50d9fe4126e14"
  },
  "darwin-x64": {
    file: `node-v${NODE_PIN}-darwin-x64.tar.gz`,
    sha256: "584e8ea7a28ae61bd74d550c23883026b6febf7c0def35588a0ff62128875272"
  },
  "linux-arm64": {
    file: `node-v${NODE_PIN}-linux-arm64.tar.gz`,
    sha256: "b6f6681e3560e4d61ffbcd6686e25640624276f4b6b28015647bbeee0fb9a5a8"
  },
  "linux-x64": {
    file: `node-v${NODE_PIN}-linux-x64.tar.gz`,
    sha256: "dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937"
  },
  "win32-x64": {
    file: `node-v${NODE_PIN}-win-x64.zip`,
    sha256: "97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc"
  },
  // Windows on ARM is a real machine people develop on (Surface, Snapdragon X) and Node
  // publishes a build for it. Leaving it out did not degrade gracefully: the installer threw
  // AFTER the plugin was already installed, telling the user their architecture is
  // unsupported when upstream supports it perfectly well.
  "win32-arm64": {
    file: `node-v${NODE_PIN}-win-arm64.zip`,
    sha256: "e182bd1026a6811c5ef22d8380dcc0bbb78006f752ee911f830f9b418e0da22f"
  }
};
function nodeDownloadUrl(artifact) {
  return `https://nodejs.org/dist/v${NODE_PIN}/${artifact.file}`;
}
function nodeArtifactFor(platform2, arch) {
  return NODE_ARTIFACTS[`${platform2}-${arch}`] ?? null;
}
function nodeBinRelativePath(platform2) {
  return platform2 === "win32" ? "node.exe" : "bin/node";
}
var RUNTIME_INTERPRETER = "node";
function canonicalInterpreterNeedsLink(platform2) {
  return platform2 !== "win32";
}

// ../shared/dist/trusted-root.js
var TRUSTED_ROOT = '{\n "signatures": [\n  {\n   "keyid": "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e",\n   "sig": "30640230336bcb9bf2cd51d4e1c32e62e26bc776ff4793b973565a22c427bca132c939f2f52c5e65bee7bacadca876c0553fafad023055cb3986793b650123e37e921ea009746f6295f7390c7c8d81e367b8e5d983b8b53b8545a9af0972f919963ef4dff375"\n  }\n ],\n "signed": {\n  "_type": "root",\n  "consistent_snapshot": true,\n  "expires": "2027-12-21T06:17:58Z",\n  "keys": {\n   "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914": {\n    "keytype": "ecdsa",\n    "keyval": {\n     "public": "-----BEGIN PUBLIC KEY-----\\nMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEaZFVxDKw+wJ5Aig5C0ujkvBbYPmuzaGl\\npZpiheCL38nWhseMfiULH+2FzSxKGRzPQ7A2vS4+pYMzsCyQdbRiCPf53DS0ZWl1\\nl0jZ2Y36Bucs5XRjneqvhBbACLZCF6SA\\n-----END PUBLIC KEY-----\\n"\n    },\n    "scheme": "ecdsa-sha2-nistp384",\n    "x-tuf-on-ci-online-uri": "awskms:arn:aws:kms:us-east-1:951343843336:key/b3cc814f-63e3-4b05-9e78-c3f3eaf46c93"\n   },\n   "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e": {\n    "keytype": "ecdsa",\n    "keyval": {\n     "public": "-----BEGIN PUBLIC KEY-----\\nMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEm4i328fk3GTaQJLHIreikkcOyAzBqVto\\nwmmysvCJtZetICZrC00rnlfYl6MRpHLdTRkgN5Eg8tvAf3C1YGptPW7USpEBrj/R\\nY8nILcHMO1AXNi3SGNFUOKOtMt7NVK2f\\n-----END PUBLIC KEY-----\\n"\n    },\n    "scheme": "ecdsa-sha2-nistp384",\n    "x-tuf-on-ci-keyowner": "@ravi-sp"\n   }\n  },\n  "roles": {\n   "root": {\n    "keyids": [\n     "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e"\n    ],\n    "threshold": 1\n   },\n   "snapshot": {\n    "keyids": [\n     "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914"\n    ],\n    "threshold": 1,\n    "x-tuf-on-ci-expiry-period": 365,\n    "x-tuf-on-ci-signing-period": 60\n   },\n   "targets": {\n    "keyids": [\n     "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e"\n    ],\n    "threshold": 1\n   },\n   "timestamp": {\n    "keyids": [\n     "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914"\n    ],\n    "threshold": 1,\n    "x-tuf-on-ci-expiry-period": 2,\n    "x-tuf-on-ci-signing-period": 1\n   }\n  },\n  "spec_version": "1.0.31",\n  "version": 1,\n  "x-tuf-on-ci-expiry-period": 365,\n  "x-tuf-on-ci-signing-period": 60\n }\n}';

// ../shared/dist/plugin-handoff.js
var PLUGIN_HANDOFF_LIVE = false;
function pluginHandoffLive(root = TRUSTED_ROOT, flag2 = PLUGIN_HANDOFF_LIVE) {
  return root !== null && flag2;
}

// ../shared/dist/client-channel.js
var release = external_exports.string().regex(/^\d{4}\.\d{1,2}\.\d+(-qa\.\d+)?$/);
var nodeVersion = external_exports.string().regex(/^\d+\.\d+\.\d+$/);
var channelFile = external_exports.object({
  client: release,
  node_major: external_exports.number().int().positive(),
  node_max: nodeVersion.optional(),
  node_deny: external_exports.array(nodeVersion).optional()
}).refine((c) => c.node_max === void 0 || Number(c.node_max.split(".")[0]) === c.node_major, {
  message: "node_max must be a version of node_major"
});
var CLIENT_UPDATES_URL = "https://updates.granthia.ai";
function parseChannelFile(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("the channel file is not JSON");
  }
  const parsed = channelFile.safeParse(raw);
  if (!parsed.success)
    throw new Error(`the channel file is not valid: ${parsed.error.issues[0]?.message ?? "unknown"}`);
  return parsed.data;
}

// ../shared/dist/org-rules.js
var orgRulesPack = external_exports.object({
  name: external_exports.string().max(200),
  globs: external_exports.array(external_exports.string().max(500)).max(50),
  content: external_exports.string().max(1e5)
});
var orgRulesDraftInput = external_exports.object({
  core: external_exports.string().max(1e5),
  packs: external_exports.array(orgRulesPack).max(100)
});
var expectedRevision = { expected_revision: external_exports.string().max(100).optional() };
var orgRulesDraftSaveInput = orgRulesDraftInput.extend(expectedRevision);
var orgRulesPublishInput = external_exports.object(expectedRevision).nullish();
var orgRulesDraftChanged = external_exports.object({
  error: external_exports.literal("draft changed"),
  updated_by: external_exports.string().nullable(),
  updated_at: external_exports.string().nullable()
});
var rulesBody = { core: external_exports.string(), packs: external_exports.array(orgRulesPack) };
var orgRulesVersionResponse = external_exports.object({
  version: external_exports.number().int().positive(),
  ...rulesBody,
  published_by: external_exports.string(),
  published_at: external_exports.string()
});
var orgRulesSummaryResponse = external_exports.object({
  enabled: external_exports.boolean(),
  current: orgRulesVersionResponse.nullable()
});
var orgRulesDraftResponse = external_exports.object({
  ...rulesBody,
  updated_by: external_exports.string().nullable(),
  updated_at: external_exports.string().nullable(),
  // Identifies this content; send it back as `expected_revision`. Optional so the web still reads a
  // draft from an engine on the previous image during a rollout.
  revision: external_exports.string().optional()
});
var orgRulesVersionsResponse = external_exports.object({
  versions: external_exports.array(external_exports.object({ version: external_exports.number().int().positive(), published_by: external_exports.string(), published_at: external_exports.string() }))
});
var orgRulesPublishResponse = external_exports.object({ version: external_exports.number().int().positive() });
var orgRulesPublishRefused = external_exports.object({
  error: external_exports.literal("publish refused"),
  problems: external_exports.array(external_exports.object({ item: external_exports.string(), message: external_exports.string() }))
});
var orgRulesEnabledInput = external_exports.object({ enabled: external_exports.boolean() });
var ORG_RULES_TOOLS = ["claude", "codex", "copilot", "grok", "antigravity"];
var ORG_RULES_REPORT_STATES = ["tampered", "modified", "missing", "shadowed", "new_tool"];
function isCanonicalRepoUrl(url2) {
  return url2.length <= 500 && /^[^\s/]+\/\S+$/.test(url2) && canonicalizeRepoUrl(url2) === url2;
}
var FORMAT_KEYS = ["agents", ...ORG_RULES_TOOLS];
var repoUrl = external_exports.string().refine(isCanonicalRepoUrl, { message: "repo_url is not a canonical git remote URL" });
var orgRulesReportInput = external_exports.object({
  repo_url: repoUrl,
  rules_version: external_exports.number().int().positive(),
  // Stored as reported, so bounded to what a client can truthfully send: one format per renderer
  // key, and each tool once.
  format_version: external_exports.record(external_exports.string(), external_exports.number().int().positive()).refine((f) => Object.keys(f).every((k) => FORMAT_KEYS.includes(k)), {
    message: "format_version names an unknown renderer"
  }),
  targets: external_exports.array(external_exports.enum(ORG_RULES_TOOLS)).max(ORG_RULES_TOOLS.length).refine((t) => new Set(t).size === t.length, { message: "targets must not repeat" }),
  states: external_exports.array(external_exports.enum([...ORG_RULES_REPORT_STATES, "disabled"])).superRefine((states, ctx) => {
    if (new Set(states).size !== states.length) {
      ctx.addIssue({ code: external_exports.ZodIssueCode.custom, message: "states must not repeat" });
    } else if (states.includes("disabled") && states.length > 1) {
      ctx.addIssue({ code: external_exports.ZodIssueCode.custom, message: "disabled must be the only state" });
    }
  })
});
var orgRulesBundleResponse = external_exports.object({
  enabled: external_exports.boolean(),
  rules_version: external_exports.number().int().positive(),
  format_version: external_exports.record(external_exports.string(), external_exports.number().int().positive()),
  files: external_exports.array(external_exports.object({
    path: external_exports.string(),
    kind: external_exports.enum(["whole", "region"]),
    content: external_exports.string(),
    sha256: external_exports.string()
  }))
});
var orgRulesReposResponse = external_exports.object({
  repos: external_exports.array(external_exports.object({
    repo_url: external_exports.string(),
    rules_version: external_exports.number().int(),
    states: external_exports.array(external_exports.string()),
    targets: external_exports.array(external_exports.string()),
    reported_by: external_exports.string(),
    reported_at: external_exports.string(),
    created_by: external_exports.string(),
    created_by_email: external_exports.string(),
    // How many rows this creator created across the whole organisation (the forget-all dialog).
    created_by_total: external_exports.number().int(),
    // The project that holds this repository's conversations, if it has any.
    project_id: external_exports.string().nullable().optional()
  })),
  page: external_exports.number().int().positive(),
  // Rows in this list, which `attention=true` narrows; `total_all` is every reported repository.
  total: external_exports.number().int(),
  // Both cover every page. Optional for the same rollout reason as the draft's revision.
  total_all: external_exports.number().int().optional(),
  needs_attention: external_exports.number().int().optional(),
  // Every reported repository, each counted once under the most serious thing it reported.
  by_state: external_exports.object({
    up_to_date: external_exports.number().int(),
    behind: external_exports.number().int(),
    needs_fix: external_exports.number().int(),
    paused: external_exports.number().int()
  }).optional()
});
var orgRulesForgetAllResponse = external_exports.object({ deleted: external_exports.number().int() });

// ../shared/dist/launcher.js
var INSTALL_URL = "https://granthia.ai/install.sh";
var INSTALL_COMMAND = `curl -fsSL ${INSTALL_URL} | bash`;
var INSTALL_PS1_URL = "https://granthia.ai/install.ps1";
var LAUNCHER_SH = `#!/bin/sh
# Granthia launcher, written by the installer (${INSTALL_URL}). Do not edit; re-run the installer.
# The install root is where this file lives, never HOME: on Windows a shell's HOME can be a
# redirected home drive that is not the profile the installer wrote to.
G="$(CDPATH= cd -P -- "$(dirname -- "$0")/.." 2>/dev/null && pwd)" || G="$HOME/.granthiaai"
granthiaai_pick() {
  R=""; C=""
  [ -r "$1" ] || return 1
  { IFS= read -r R && IFS= read -r C; } <"$1" 2>/dev/null || return 1
  case "$R" in node-v[0-9]*) ;; *) return 1 ;; esac
  case "$C" in [0-9]*) ;; *) return 1 ;; esac
  case "$R$C" in */*|*..*) return 1 ;; esac
  [ -f "$G/runtime/$R/.ok" ] && [ -f "$G/client/$C/.ok" ]
}
if granthiaai_pick "$G/current" || granthiaai_pick "$G/current.bak"; then
  # node.exe on Windows, where Git Bash runs this same file.
  N="$G/runtime/$R/node"
  [ -e "$N" ] || N="$N.exe"
  exec "$N" "$G/client/$C/granthiaai.js" "$@"
fi
echo "Granthia's install is damaged; run the installer again: ${INSTALL_COMMAND}" >&2
exit 1
`;
var LAUNCHER_CMD_LINES = [
  "@echo off",
  `rem Granthia launcher, written by the installer (${INSTALL_PS1_URL}). Do not edit; re-run the installer.`,
  "setlocal EnableExtensions DisableDelayedExpansion",
  'for %%I in ("%~dp0..") do set "G=%%~fI"',
  'call :pick "%G%\\current" && goto run',
  'call :pick "%G%\\current.bak" && goto run',
  `>&2 echo Granthia's install is damaged; run the installer again: irm ${INSTALL_PS1_URL} ^| iex`,
  "exit /b 1",
  ":run",
  '"%G%\\runtime\\%R%\\node.exe" "%G%\\client\\%C%\\granthiaai.js" %*',
  "exit /b %ERRORLEVEL%",
  ":pick",
  'set "R=" & set "C="',
  'if not exist "%~1" exit /b 1',
  'for /f "usebackq delims=" %%L in ("%~1") do if not defined R (set "R=%%L") else if not defined C (set "C=%%L")',
  "if not defined R exit /b 1",
  "if not defined C exit /b 1",
  'if not "%R:~0,6%"=="node-v" exit /b 1',
  'if not "%R:\\=%"=="%R%" exit /b 1',
  'if not "%R:/=%"=="%R%" exit /b 1',
  'if not "%C:\\=%"=="%C%" exit /b 1',
  'if not "%C:/=%"=="%C%" exit /b 1',
  'if not exist "%G%\\runtime\\%R%\\.ok" exit /b 1',
  'if not exist "%G%\\client\\%C%\\.ok" exit /b 1',
  "exit /b 0"
];

// src/runtime-archive.ts
var exec = promisify(execFile);
async function ensureCanonicalName(root, platform2) {
  if (!canonicalInterpreterNeedsLink(platform2)) return;
  const canonical = join3(root, RUNTIME_INTERPRETER);
  const real = join3(root, nodeBinRelativePath(platform2));
  const staged = `${canonical}.tmp-${process.pid}`;
  await rm2(staged, { force: true }).catch(() => {
  });
  try {
    await symlink(nodeBinRelativePath(platform2), staged);
  } catch {
    await copyFile(real, staged);
  }
  try {
    await rename2(staged, canonical);
  } catch (err) {
    await rm2(staged, { force: true }).catch(() => {
    });
    throw err;
  }
}
async function extractArchive(archivePath, intoDir) {
  if (archivePath.endsWith(".zip")) {
    await exec(
      "powershell",
      [
        "-NoProfile",
        "-Command",
        "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath $env:GRANTHIAAI_ZIP -DestinationPath $env:GRANTHIAAI_DEST -Force"
      ],
      { env: { ...process.env, GRANTHIAAI_ZIP: archivePath, GRANTHIAAI_DEST: intoDir } }
    );
    return;
  }
  await exec("tar", ["-xzf", archivePath, "-C", intoDir]);
}
async function sweepAbandoned(dir, pattern = /^(?:\.staging|runtime\.old)-(\d+)$/) {
  try {
    for (const name of await readdir(dir)) {
      const m = pattern.exec(name);
      if (!m) continue;
      const pid = Number(m[1]);
      if (pid === process.pid) continue;
      try {
        process.kill(pid, 0);
        continue;
      } catch {
      }
      await rm2(join3(dir, name), { recursive: true, force: true });
    }
  } catch {
  }
}

// src/shared-install.ts
var OK = ".ok";
var RETIRE_AFTER_MS = 24 * 60 * 60 * 1e3;
var PREVIOUS_MAJOR_KEPT_MS = 30 * RETIRE_AFTER_MS;
function sharedRoot() {
  return granthiaaiDir();
}
function runtimeRoot() {
  return join4(sharedRoot(), "runtime");
}
function runtimePath(name) {
  return join4(runtimeRoot(), name);
}
function clientPath(name) {
  return join4(sharedRoot(), "client", name);
}
function isSharedInstallScript(scriptPath) {
  if (!scriptPath) return false;
  const rel = relative(join4(sharedRoot(), "client"), scriptPath);
  return rel !== "" && !rel.startsWith("..") && !rel.startsWith(sep) && rel.split(sep).length === 2;
}
async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}
var CLIENT_FILES = ["granthiaai.js", "openpgp.mjs", "NOTICE"];
async function markOk(dir) {
  await writeFile4(join4(dir, OK), "");
}
var RUNTIME_NAME = /^node-v[0-9][0-9A-Za-z.-]*$/;
var CLIENT_NAME = /^[0-9][0-9A-Za-z.-]*$/;
async function pick2(file2) {
  let text;
  try {
    text = await readFile4(file2, "utf-8");
  } catch {
    return null;
  }
  const [runtime, client] = text.split("\n");
  if (!runtime || !client || !RUNTIME_NAME.test(runtime) || !CLIENT_NAME.test(client)) return null;
  if (!await exists(join4(runtimePath(runtime), OK)) || !await exists(join4(clientPath(client), OK))) return null;
  return { runtime, client };
}
async function readPointer() {
  return await pick2(join4(sharedRoot(), "current")) ?? await pick2(join4(sharedRoot(), "current.bak"));
}
async function replaceFile(path, text) {
  const tmp = `${path}.tmp-${process.pid}`;
  await writeFile4(tmp, text);
  await rename3(tmp, path);
}
async function writePointer(p) {
  await mkdir4(sharedRoot(), { recursive: true });
  const text = `${p.runtime}
${p.client}
`;
  await replaceFile(join4(sharedRoot(), "current"), text);
  await replaceFile(join4(sharedRoot(), "current.bak"), text);
}
function statePath() {
  return join4(sharedRoot(), "update.json");
}
async function readUpdateState() {
  try {
    const raw = JSON.parse(await readFile4(statePath(), "utf-8"));
    return {
      ...raw,
      held: Array.isArray(raw.held) ? raw.held.filter((v) => typeof v === "string") : [],
      retired: raw.retired && typeof raw.retired === "object" ? raw.retired : {}
    };
  } catch {
    return { held: [], retired: {} };
  }
}
async function switchClient(name) {
  const current = await readPointer();
  if (!current) throw new Error("the shared install is damaged; run the installer again");
  if (!CLIENT_NAME.test(name) || !await exists(join4(clientPath(name), OK))) {
    throw new Error(`${name} is not a complete client`);
  }
  if (current.client === name) return;
  await writePointer({ runtime: current.runtime, client: name });
  const state = await readUpdateState();
  state.previousClient = current.client;
  await writeUpdateState(state);
}
async function writeUpdateState(state) {
  await mkdir4(sharedRoot(), { recursive: true });
  await replaceFile(statePath(), `${JSON.stringify(state, null, 2)}
`);
}
async function recordCheckStarted(at) {
  const state = await readUpdateState();
  state.lastCheckAt = at;
  state.lastResult = { at, ok: false, message: "the update check did not finish" };
  await writeUpdateState(state);
}
async function switchRuntime(name, now) {
  const current = await readPointer();
  if (!current) throw new Error("the shared install is damaged; run the installer again");
  if (!RUNTIME_NAME.test(name) || !await exists(join4(runtimePath(name), OK))) {
    throw new Error(`${name} is not a complete runtime`);
  }
  if (current.runtime === name) return;
  await writePointer({ runtime: name, client: current.client });
  const state = await readUpdateState();
  state.previousRuntime = current.runtime;
  state.retired[current.runtime] = now;
  delete state.retired[name];
  await writeUpdateState(state);
}
async function cleanupRuntimes(now) {
  await sweepAbandoned(runtimeRoot(), /^\.staging-(\d+)$/);
  const current = await readPointer();
  const state = await readUpdateState();
  let names;
  try {
    names = (await readdir2(runtimeRoot())).filter((n) => RUNTIME_NAME.test(n));
  } catch {
    return;
  }
  const major = (n) => n.slice("node-v".length).split(".")[0] ?? "";
  const newestOf = (m) => names.filter((n) => major(n) === m).sort((a, b) => a.localeCompare(b, void 0, { numeric: true })).at(-1);
  const otherMajors = new Set(names.map(major).filter((m) => current && m !== major(current.runtime)));
  const keptLonger = new Set([...otherMajors].map(newestOf));
  for (const name of names) {
    if (name === current?.runtime || name === state.previousRuntime) continue;
    const since = state.retired[name];
    if (since === void 0) {
      state.retired[name] = now;
      continue;
    }
    if (now - since < (keptLonger.has(name) ? PREVIOUS_MAJOR_KEPT_MS : RETIRE_AFTER_MS)) continue;
    try {
      await rm3(runtimePath(name), { recursive: true });
      delete state.retired[name];
    } catch {
    }
  }
  for (const name of Object.keys(state.retired)) {
    if (!names.includes(name)) delete state.retired[name];
  }
  await writeUpdateState(state);
}
async function cleanupClients(now) {
  const root = join4(sharedRoot(), "client");
  await sweepAbandoned(root, /^\.staging-(\d+)$/);
  const current = await readPointer();
  const state = await readUpdateState();
  const retired = { ...state.clientRetired ?? {} };
  let names;
  try {
    names = (await readdir2(root)).filter((n) => CLIENT_NAME.test(n));
  } catch {
    return;
  }
  for (const name of names) {
    if (name === current?.client || name === state.previousClient) {
      delete retired[name];
      continue;
    }
    const since = retired[name];
    if (since === void 0) {
      retired[name] = now;
      continue;
    }
    if (now - since < RETIRE_AFTER_MS) continue;
    try {
      await rm3(clientPath(name), { recursive: true });
      delete retired[name];
    } catch {
    }
  }
  for (const name of Object.keys(retired)) if (!names.includes(name)) delete retired[name];
  await writeUpdateState({ ...state, clientRetired: retired });
}

// src/commands/update.ts
import { spawn as nodeSpawn } from "child_process";

// src/client-update.ts
import { execFile as execFile2 } from "child_process";
import { mkdir as mkdir6, readFile as readFile6, rename as rename4, rm as rm5, writeFile as writeFile5 } from "fs/promises";
import { join as join5 } from "path";
import { promisify as promisify2 } from "util";

// src/lock.ts
import { mkdir as mkdir5, open as open3, readFile as readFile5, rm as rm4, stat } from "fs/promises";
var STALE_MS = 10 * 60 * 1e3;
var REFRESH_LOCK_WAIT_MS = 15 * 1e3;
var REFRESH_LOCK_POLL_MS = 100;
var REFRESH_LOCK_STALE_MS = 60 * 1e3;
async function isStale(path, now, staleMs = STALE_MS) {
  try {
    const data = JSON.parse(await readFile5(path, "utf-8"));
    if (typeof data.at === "number") return now - data.at > staleMs;
  } catch {
  }
  try {
    const s = await stat(path);
    return now - s.mtimeMs > staleMs;
  } catch {
    return true;
  }
}
async function tryCreate(path, now) {
  try {
    const fh = await open3(path, "wx");
    try {
      await fh.write(JSON.stringify({ pid: process.pid, at: now }));
    } finally {
      await fh.close();
    }
    return { release: () => rm4(path, { force: true }) };
  } catch (err) {
    if (err.code !== "EEXIST") throw err;
    return "exists";
  }
}
async function acquireLock(sessionPath, now = Date.now()) {
  const path = lockPath(sessionPath);
  for (let attempt = 0; attempt < 2; attempt++) {
    const lock = await tryCreate(path, now);
    if (lock !== "exists") return lock;
    if (!await isStale(path, now)) return null;
    await rm4(path, { force: true });
  }
  return null;
}
var FULL_SCAN_STALE_MS = 45 * 60 * 1e3;
async function acquireFullScanLock(now = Date.now()) {
  await mkdir5(granthiaaiDir(), { recursive: true });
  const path = fullScanLockPath();
  for (let attempt = 0; attempt < 2; attempt++) {
    const lock = await tryCreate(path, now);
    if (lock !== "exists") return lock;
    if (!await isStale(path, now, FULL_SCAN_STALE_MS)) return null;
    await rm4(path, { force: true });
  }
  return null;
}
var UPDATE_STALE_MS = 60 * 60 * 1e3;
async function holderGone(path) {
  try {
    const { pid } = JSON.parse(await readFile5(path, "utf-8"));
    if (typeof pid !== "number" || pid === process.pid) return false;
    process.kill(pid, 0);
    return false;
  } catch (err) {
    return err.code === "ESRCH";
  }
}
async function acquireUpdateLock(now = Date.now()) {
  await mkdir5(granthiaaiDir(), { recursive: true });
  const path = updateLockPath();
  for (let attempt = 0; attempt < 2; attempt++) {
    const lock = await tryCreate(path, now);
    if (lock !== "exists") return lock;
    if (!await holderGone(path) && !await isStale(path, now, UPDATE_STALE_MS)) return null;
    await rm4(path, { force: true });
  }
  return null;
}
async function acquireRefreshLock(deps) {
  await mkdir5(granthiaaiDir(), { recursive: true });
  const path = refreshLockPath();
  const deadline = deps.now() + (deps.waitMs ?? REFRESH_LOCK_WAIT_MS);
  for (; ; ) {
    const now = deps.now();
    const lock = await tryCreate(path, now);
    if (lock !== "exists") return lock;
    if (await isStale(path, now, REFRESH_LOCK_STALE_MS)) {
      await rm4(path, { force: true });
      continue;
    }
    if (deps.now() >= deadline) return null;
    await deps.sleep(REFRESH_LOCK_POLL_MS);
  }
}

// src/version.ts
var CLIENT_VERSION = true ? "2026.12.4-qa.6" : "0.0.0-dev";
function compareVersions(a, b) {
  const pa = a.split(".").map((n) => parseInt(n, 10) || 0);
  const pb = b.split(".").map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] ?? 0;
    const y = pb[i] ?? 0;
    if (x < y) return -1;
    if (x > y) return 1;
  }
  return 0;
}

// src/client-update.ts
var execFileP = promisify2(execFile2);
function clientUpdatesLive() {
  return TRUSTED_ROOT !== null;
}
function defaults() {
  return {
    fetch: globalThis.fetch,
    baseUrl: process.env.GRANTHIAAI_UPDATES_URL || CLIENT_UPDATES_URL,
    root: TRUSTED_ROOT,
    channel: "stable",
    now: Date.now,
    run: async (file2, args) => (await execFileP(file2, args, { timeout: 3e4 })).stdout
  };
}
var channelTarget = (c) => c === "qa" ? "qa/channel.json" : `channels/${c}.json`;
var clientTarget = (c, version2, file2) => `${c === "qa" ? "qa/" : ""}client/${version2}/${file2}`;
async function openRepository(d, root) {
  const { Updater, BaseFetcher } = await Promise.resolve().then(() => __toESM(require_dist2(), 1));
  const { DownloadHTTPError } = await Promise.resolve().then(() => __toESM(require_error2(), 1));
  class InjectedFetcher extends BaseFetcher {
    async fetch(url2) {
      const res = await d.fetch(url2);
      if (!res.ok || !res.body) throw new DownloadHTTPError(`download failed (${res.status}): ${url2}`, res.status);
      return res.body;
    }
  }
  const metadataDir = join5(sharedRoot(), "tuf");
  await mkdir6(metadataDir, { recursive: true });
  await writeFile5(join5(metadataDir, "root.json"), root, { flag: "wx" }).catch((err) => {
    if (err.code !== "EEXIST") throw err;
  });
  const updater = new Updater({
    metadataDir,
    // tuf-on-ci publishes metadata under /metadata/ and artifacts under /targets/.
    metadataBaseUrl: `${d.baseUrl}/metadata`,
    targetBaseUrl: `${d.baseUrl}/targets`,
    fetcher: new InjectedFetcher()
  });
  await updater.refresh();
  return updater;
}
async function record2(at, ok2, message) {
  const state = await readUpdateState();
  state.lastResult = { at, ok: ok2, message };
  await writeUpdateState(state);
}
async function updateClient(overrides = {}) {
  const d = { ...defaults(), ...overrides };
  if (!d.root) return { status: "disabled" };
  const lock = await acquireUpdateLock(d.now());
  if (!lock) return { status: "busy" };
  const staging = clientPath(`.staging-${process.pid}`);
  try {
    const pointer = await readPointer();
    if (!pointer) throw new Error("the shared install is damaged; run the installer again");
    await recordCheckStarted(d.now());
    const updater = await openRepository(d, d.root);
    const channelInfo = await updater.getTargetInfo(channelTarget(d.channel));
    if (!channelInfo) throw new Error(`the repository has no ${d.channel} channel`);
    await rm5(staging, { recursive: true, force: true });
    await mkdir6(staging, { recursive: true });
    const channelPath = await updater.downloadTarget(channelInfo, join5(staging, "channel.json"));
    const channel = parseChannelFile(await readFile6(channelPath, "utf-8"));
    const state = await readUpdateState();
    state.channel = { name: d.channel, file: channel, verifiedAt: d.now() };
    await writeUpdateState(state);
    const floor = await siteClientVersion();
    if (floor !== void 0 && compareVersions(channel.client, floor) < 0) {
      await record2(d.now(), true, `Granthia is up to date (${pointer.client}).`);
      return { status: "up-to-date", version: pointer.client, channel };
    }
    if (floor !== void 0) await saveSiteClientVersion(void 0);
    if (channel.client === pointer.client) {
      await record2(d.now(), true, `Granthia is up to date (${channel.client}).`);
      return { status: "up-to-date", version: channel.client, channel };
    }
    const unpacked = join5(staging, channel.client);
    await mkdir6(unpacked);
    for (const file2 of CLIENT_FILES) {
      const info = await updater.getTargetInfo(clientTarget(d.channel, channel.client, file2));
      if (!info) throw new Error(`the repository has no ${file2} for client ${channel.client}`);
      await updater.downloadTarget(info, join5(unpacked, file2));
    }
    const script = join5(unpacked, "granthiaai.js");
    const node2 = join5(runtimePath(pointer.runtime), nodeBinRelativePath(process.platform));
    const reported2 = (await d.run(node2, [script, "--version"]).catch(() => "")).trim();
    if (reported2 !== channel.client) {
      throw new Error(`the downloaded client did not run (reported "${reported2}")`);
    }
    await rm5(clientPath(channel.client), { recursive: true, force: true });
    await rename4(unpacked, clientPath(channel.client));
    await markOk(clientPath(channel.client));
    await switchClient(channel.client);
    await record2(d.now(), true, `Updated Granthia to ${channel.client}.`);
    await cleanupClients(d.now());
    return { status: "updated", version: channel.client, previous: pointer.client, channel };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    await record2(d.now(), false, reason).catch(() => {
    });
    return { status: "failed", reason };
  } finally {
    await rm5(staging, { recursive: true, force: true }).catch(() => {
    });
    await lock.release();
  }
}

// src/node-update.ts
import { createHash as createHash3 } from "crypto";
import { execFile as execFile4 } from "child_process";
import { mkdir as mkdir8, rename as rename6, rm as rm7, writeFile as writeFile7 } from "fs/promises";
import { join as join7 } from "path";
import { promisify as promisify4 } from "util";

// src/node-release-keys.ts
var NODE_RELEASE_KEYS = [
  {
    fingerprint: "108F52B48DB57BB0CC439B2997B01419BD92F80A",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmQINBFltAggBEADHYmcgBOWwJTVRJCnqEpC8IvOber468ikSgNolQHFbyUkJy/kd\ncx+byBnvqs+s050N6EocIkmPvaa+ptNYf21uDnGKPyFqPMKn68iAXwVDasUK1SST\nlQSixf4qyHjcD7oyDm+1behw0J+KEnjLj941/Q4TOTu93ntRtgBKX0urXTvGjuxk\niHyMiPSiisuV4S0cpi5XsPOPrCvRFrx6xUGRAPf5+MVJkbS5AknmE/aFaMa7yfXe\nhZEYIwJzHFgYYRTZH4RB+a6fO3VqVdEEO2oHtR34c4bEn28rtgcrJv/3rTa1yXZx\nWf/qGHthRUXY+eHwV+Ih3zOxlQ+nGBK5sarqpOLF2iuVYbmtJeYo6b0LQRVxNEOo\nkmxEOJEpkKJfq1nWRd3hY80KRnNCwCbGjM5i2s8IbyDtvmyVCZAtpBkQOpL24Uej\nO15EaqJUMLbAwbrj3vNZZBRcWC4/MWL8seYYn05cIRKp9tf8+JsJFpq1VYcgtMjJ\nbu11+B/lhuNwDow+iBETfHgwNl61B9/2AlyMo2qGnnJ9Q/fBxJDV+F/cSun/zyr5\nks5wIuzY8fDYzmqaYROgZObGDwqbEON5wl/iQKFSMfLB138AP1TY7yDLueuuohpL\nCxEiVntr6+d7FIWIDfJS7FLQJvC6riUfp9TWXjnqPjIQPeraGNlqKSUIeQARAQAB\ntCJSdXkgQWRvcm5vIDxydXlhZG9ybm9AaG90bWFpbC5jb20+iQI5BBMBCAAjBQJZ\nbQIIAhsDBwsJCAcDAgEGFQgCCQoLBBYCAwECHgECF4AACgkQl7AUGb2S+AqKBw//\naQJ7OXWKXIiIr45ojfTJ7IaFbhaRE3awRyzrnnaGmZSiv4RN6Uzbx7FrzOPVKr/S\nzelUVYlRt+umZCIcB3fv0bOqa32GXHNN6mVPQL1OWFPfS6NqV9tEpE3bdGmffYck\n1r3Hst/kL5OeTp6VV7YP1bMy1kvoGNzOWKnZx1sV5FKOVWmJ05mG6QGj+rFOEE5C\n/mQbs6x8/aoIVXMNdNJMGPcA/+lPKaz1vk2yIt1r5YTtTlzz0IihltYUihuoi22G\nViwSOqjtK6c6HhfeUOfz53rZKjgtcmQNFlypVJLCb2tUZQSTauOiaY25Qs3jkvTX\nHi+QqIWH3slDBtF/CsppDFb02jSFyHYbNvWnlOPHAcjYHwMGPXdNJCVDB9a8XQHU\nlYJQFvy1uDefycWYZk9zveaeHEiB/zHX5q16yT2jQxpt1oPjZzVU/fmPtIw5vHmn\nHMG1lO6A22mKXArmH+RwLrSIYIT9VYpY5nkhKikCPe4mAL3jQmkObAJh6q8+cVGG\n8+CjEQXMYQ/6ui8+2vqUNfakzOCdzUDc+pTIm93kGXkMaUObS94ocMxqBZgFpiGS\nix1oxF9ggAzIySu+FEflxzyNBqXyCg/CwQl5hBkWhTJ8cdBWCCbHKZvDwgF0otSH\nH5xJnvc4OKF46CCrXezT9tn3ZnE7/eZse9f0gSKteXO5Ag0EWW0CCAEQAOjS4fWh\nZ6dmAs4suTyf26i+rpDiL8SRoR2uxH4G2fepxFWHPPsiYEdGyXFeY87I80la9bJ1\n7LjYqdTscNq1jQPfkeV6wd+XOm8oDXHszvuZMLPApc7BBOEcMpvG4X8iABVn4/Aq\nYqOAHyztph9Fai1TefqgBxlLJNGXUDCruqJxIQpAlEPgV/kSmvTen4ieiaECWupa\nnox6RY/012HhpkwNtVBuVQwTd33/FHCysZZvv92rZyFqIfkLP5am1xUmbShsmmaX\n0VOUjjyrMaCHrdwAnG09qDRRltKQiSjBWv4qH2EZl6E7KPQQdIIeUBCKU2tSQLw4\nfaQj5Mgjnbt57XYA8UALuQQxg5rIKrgqg9602Sp+JlP1xbNe+RgIRzK5foR10rAT\noDYWsDLDtFEM08zNWAsgndt1BbtFOS38oiLYFpscFAvKke8Z6SG68bhqvLK+jh+S\ncBrCTc2VCUA+MkGgpWbUjvEYrBgjpChmj+CHThOGRE1PPNz7lpHFdgFkIsDDSyrW\nFaJuqS4/oWz1zpivKDim8AATiRxhCiVDd+l9bR9YKHHTaBcZw8FJT2YUsH6/dTKZ\neOjFaNH6nY/A0S4QAXI2TPIl7rTwCHm9+GxqJtTPIqHfvoZ2hfL3N3LguZxjuEEp\n48mDr+Pvib2HdoTYc6KeqBJ6xl+hCs2vwE2FABEBAAGJAh8EGAEIAAkFAlltAggC\nGwwACgkQl7AUGb2S+AoKVBAAj8SuwYHG3c0cgcgKxV6WcYLyPuZywsUZA02CA70B\ngSZi6lyrhPb2akXq3Mrh0NX0GxfgDHokggaMuXZtuluj/9FhWCqlvcG4sb3gujnX\nunzzYBZ8KtgPDLFV4zAVdHBsQnSFKFeemVvKYD1vlkGPkHoO8JHl9gZz/mei0OER\ncyYbyw4ufUEgSEGaKf1BfHveXeM5F2atthtjYvhsq5RsrUB9QazG/UKu0fMCof/6\n3WkwlJoi00SNtMbwqFkhnjxZkZ9S+flLj4TXciGuopNkzZwnUtBjTqrSjgedTKpH\n8S5vPiqBORR8hcb3lKKHSIyIBDHkf0Tk5sDNjobmRzp0LQ7hKh3HgCfNMLOwffTO\nw8ZMI/B14VHnsrzrUIms4Gs8lohT4FdbC+SxW9bdN8ifGPVojD6IsxQXpgTXGddT\nZJDuFrNZJsrPguinZSzXBIA1sqLHf4jc6iH/qkdOr3jmDWiFtXJD5mH8hy+a2NZ9\nVNsIyghvEedwy61grPghFDrkJKN/nmbTsoS5zVIkBwCtvdY7/8cXdY4QFXWREWAu\nzvT091yoDiEFqFc0HUTEHzJEHwDiBNaRvWvsph3/wejwrPz6IZ8jh/dvhTH1ueF7\nn+uWqOu9Yo24d3z8jRopp7dTponoPYTQKmH8uzNeqvO3DFxm7fJ7TSrXaYJndOQ3\nAI4=\n=Sf/w\n-----END PGP PUBLIC KEY BLOCK-----\n"
  },
  {
    fingerprint: "5BE8A3F6C8A5C01D106C0AD820B1A390B168D356",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmDMEaGA63BYJKwYBBAHaRw8BAQdAo/yU+MutacFmmn0CEX495goNrBxR24235XLM\ncvHYjfq0L0FudG9pbmUgZHUgSGFtZWwgPGR1aGFtZWxhbnRvaW5lMTk5NUBnbWFp\nbC5jb20+iI4EExYKADYWIQRb6KP2yKXAHRBsCtggsaOQsWjTVgUCaGA63AIbAwQL\nCQgHBBUKCQgFFgIDAQACHgUCF4AACgkQILGjkLFo01afgwEA/sLHqsj7ml2vyDoT\nKDPE8n9a80ZOh14OfnlOe0cCZA8BAMEOOk7QFI69DIlV1nMiqcFCqQFoSzBU2LkI\nR17p/j4NtDNBbnRvaW5lIGR1IEhhbWVsIDxhbnRvaW5lLmR1aGFtZWxAcGxhdGZv\ncm1hdGljLmRldj6IjgQTFgoANhYhBFvoo/bIpcAdEGwK2CCxo5CxaNNWBQJpsCMx\nAhsDBAsJCAcEFQoJCAUWAgMBAAIeAQIXgAAKCRAgsaOQsWjTVr/sAPwIBsG8g6ND\nzoNRTX1wPKBvfZg1NP7tYCyM5sxQfrpuLAEA05AhG4xBILfhL/f0pqR5jXfxg6gz\nT6WfeVeS6zeHZwe4OARoYDrcEgorBgEEAZdVAQUBAQdAQVmtih8AO3ryBQMR/22x\nWHVKLjAbCiH2cMxNH+iy1RQDAQgHiHgEGBYKACAWIQRb6KP2yKXAHRBsCtggsaOQ\nsWjTVgUCaGA63AIbDAAKCRAgsaOQsWjTVu8oAP9Bc+QY+9FikX3YvMgWAqiDlVOy\no0y6UIZGBMSQlF80wAD/d34LqtVIVe9oe5NO3xA75+6Ew8tGeAjUq/ovagr5dAU=\n=JsVv\n-----END PGP PUBLIC KEY BLOCK-----\n"
  },
  {
    fingerprint: "655F3B5C1FB3FA8D1A0CA6BDE4A7D232B936D2FD",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmDMEakIjcxYJKwYBBAHaRw8BAQdAYRFWvBCAd9dDjKTePuAvvzAWxhvojAXco0m4\n2AMh/MC0H1N0ZXdhcnQgWCBBZGRpc29uIDxzeGFAaWJtLmNvbT6ImQQTFgoAQRYh\nBGVfO1wfs/qNGgymveSn0jK5NtL9BQJqQiNzAhsDBQkDwmcABQsJCAcCAiICBhUK\nCQgLAgQWAgMBAh4HAheAAAoJEOSn0jK5NtL9FOEBAMpIjknm4fnEQvTmIlzy0kDu\nVplF4HR78+lBef2i4590AP9i82wtP4pH1/vynoSBMkCauFIPmF1c9MYLFF0f53zq\nArg4BGpCI3MSCisGAQQBl1UBBQEBB0AVa1WJ4P8ir/M7NaCGrX7PDs0QU9qzpzme\na5TZ44b/YgMBCAeIfgQYFgoAJhYhBGVfO1wfs/qNGgymveSn0jK5NtL9BQJqQiNz\nAhsMBQkDwmcAAAoJEOSn0jK5NtL9EzYA/Arr4hbKLaU6OUjAVbH7HGLEl0HSvxE8\n5lEgWfuNbqOtAQCF9UT0wQEfiIj2R358Ce62zV43w2yaD8Xu0M/S+hz8AQ==\n=DcLq\n-----END PGP PUBLIC KEY BLOCK-----\n"
  },
  {
    fingerprint: "890C08DB8579162FEE0DF9DB8BEAB4DFCF555EF4",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmQGNBGKD3OQBDAC3ESxNd7dHfM7Hl3sE7Xn2osS4UZkJtmXA7hdbfybzf164wCbL\ncYECq0GrGfgdnKEMWNzr2S08KkUWQwJZd70Jt1voVpqWVXdtBH/KxGwifixMkTEy\nlu0ePvJM7L5HNOIZP5njcAU03hKgIibYQW+SWj/G37yfdyNprN2uX8p4CUyJbnBc\nYOZ2W1tUzNsddvTV03JlDmfR5kwHoi5sTCqvQWTzsIQn/vGHxMqa3XjabfSvim1A\nytE1J7VIiu7P9hW1prEfUVY5+ggswUCfJl4A4WcCwFLIaIdOreiakAix7Hn5AD4D\nlyskTzDy6QRpzFVm6YyrKzUzggqa+bQ5/9aq8LdKVim/f/LmEuSQdwkEt0rOWhAX\nYJQrnJT8IFLqmgnJEygGkwcdXOBGRERRB8Mes0rfrgYHYW0WqGI5fMxyL1Ti9w+0\nAH6QFq1IoWZY8bzGk1bJe57lgJrshavpSc1ftKTqsFAoLYDsMF6lxkNyS7+OZMIx\nU9hbvuJgdPj7/lUAEQEAAbQjUmFmYWVsR1NTIDxyYWZhZWwubnVudUBob3RtYWls\nLmNvbT6JAdQEEwEKAD4CGwMFCwkIBwIGFQoJCAsCBBYCAwECHgECF4AWIQSJDAjb\nhXkWL+4N+duL6rTfz1Ve9AUCaEBt/gUJCX74GgAKCRCL6rTfz1Ve9NZ9C/9KrvxJ\nAYDlKVlfrr3o9PXwWD17Z0m3XMGBPj98DJw11/YPNtwjdCWwo3mA5zZM7jsLDYCg\nHwZ+hzi9mRBDoQSrFfZlazLkWbtSZhre0tzMaVdIUo0JfkBYNwlO6JH+AhzfEVxm\nHrWASaiBQlbe0Mxj4ru1+Td9E0g8JtEr6n3WxtIvVN+r3RzKX6HK9nMRvQz7sw6G\n4DWEe4JxZRtkIf2ypsmuCYvz9SXF13YKmpFM5gEBC3AfKjZwnVYJlmvsq6/V1roP\nNu/Z+blgS7GTRKV3ZoFsV2q4K1fcHbAKsLltc1aZgI06DpghYosE98Gp96jJvKU8\nYbtWhcMuoDHA5UIuZP8jiP699GVYJR17Q0YPqpwy5/gvXg9pqr/TMdePMr5DeU3W\n/AaPQT8tn2pxTe7ha1F1kBEOFt8aTKTPuxYZhQjbXxENOGOApWTKHQGaxmJsPwHg\ncDaPvpUzdi/jAsqJiqR1Yuu/vo03GBiPoM+Y/w+mNw0QcDh6H/Hh7AiLsxa5AY0E\nYoPc5AEMAN+Z6DX1O0fLkt0lq+N70gmO+AlFI9l4L2HKBiPCMMPCXP/iX/04zVzm\n6n3rl5ypNo+Q4um6eGwL9UGrzUJSwcD0nsvK8U+SVyDpp8e3i4+ph2XRiC5Bkktf\ngye2vTAgE9clqnDpQGnaQ689gOd9nPQAUqNXnibuZsnETusbu/+HQDqM4wdSxTGX\nQ4PaqjmyATeUcTVwh8bzdBOLZ8O2eilFgNhY30cycxevI68SnLzPz7riXTQo0pKb\nf6hvK5kn3nULn5l7b+QFtuVbffe9vo3J3OT8lEX9Cvd73y01fgDRXs5j1Zbg5OaO\nMXqMthbndq+enlhkD4vyCF07LkuHBk8lMX1yUVysMx/iqN7YS/2ZEMkJt095Q/6D\ncNigEUpTvgtPJYxHam1uXQb3Ellhap/YeCkkgOs2FOeytaIR8na/A7TjPwOM6v/t\nar+ENQDF1nChrqhlLin9j+kyiwkTypWJ0kmyU58fZGvlSh1JfjVNaMuM4f6xoFQF\nb88Au4p8swARAQABiQG8BBgBCgAmAhsMFiEEiQwI24V5Fi/uDfnbi+q0389VXvQF\nAmqVl58FCQl+6YwACgkQi+q0389VXvTjBgv/dLhxfrDi2GlSTzn7oXtbs1mljgJ1\ncIAM7In20k1zWQ5v8cO93PDYknWQ82kWfYmUsq64XlnC2DVKTzpiGSOo7OHXyZG6\nYZb/uY7uVy/Hn36aD82fNu0fARhQGTmImn5XlKg8pTMhYMNVYisg8p4kYr4WQLt8\nJZojjtOBaXJ2Z936F7BbECEvnYIbwwSRLYIfzPG47sznkp9SdVcvtvu78gYRh2ij\nwP8Y/kPAmcIIL0daHIYmQAhd/vjt1bQbPi5SDIuGuGhgmKz/BZk0n0QFD0uxQB+T\n3lzuCktZwHguHwBCFlN3CRsy27UBTq6Pd/yeDAtMztG/VeHDH1VRcfIiEC3XfN3d\nFxy5A0CLjT6i5uZHbU+ntoCV/gAsTa4QLN34vrjpoqTmp0PYywJOGuriuI0N0vT5\nYw1RweAUlXiymdEhfWs4H4HGIFTXyrtqVz+gRIRKIHmaY35ohQqmSk6E0wCZWpFS\nkyhCnmG3aood+dXxtUzOGMIzRSJmgHQi5S2d\n=YZnA\n-----END PGP PUBLIC KEY BLOCK-----\n"
  },
  {
    fingerprint: "A363A499291CBBC940DD62E41F10027AF002F8B0",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\nComment: A363 A499 291C BBC9 40DD  62E4 1F10 027A F002 F8B0\nComment: ulises Gascon <ulisesgascongonzalez@gmail.com>\n\nxsFNBF0VqLoBEACiPJYKX/UT5OFnucsBQqSmFNPsRD6JaClRqNe8wQfOZKFNLyat\njtNj2Bvuq2wDTdKSiwcT3PWtPCEVEQ5i4MMzwmnflAV4KTtj8mLCGTR3ighnf9kF\nhBdX+G4I3lQ2rIAc7ie+sI67zFmsAC7wFTw06DrB18vxl5uX7H5UqDXLsOQKE3+D\nQ2SsygI+JsCanaZ+kk6pxgflNDlWj5uRIPe82Cwxg0gS0aQKX5m//diavfhlPmuo\nYaQioe8/b6Bo9re7opWhtEFfYyGUxaRxVTLoMRwWcacspwqHcGe+rp88YmLMUXDh\nPLmgGw8aAsf+b6Wcj12zPusny1sJoG7zwm37a98blyCoYFzx/xTG6gq/RLud/xdU\nOOOhPGMH9wQK9ngVYG3Wr+LWU0ABrUBayY1wE3QBj7wYkoK6BEYknzkzm7y4tO2j\nrv/9dxV8kt8zUEDwUq01Uj3TDe3YAbbYhXTVIXFwVarCM4AmdIrvKbJZz0JWCIA9\n6M3NVyIJHqY2KYsm/YWsWMDqieLQci5M78o3wSdr4vsbvTRRGnmpEXw5cU16qY+/\nnpWm3R2H4o3IV9qRrrcYTgMdS6QohCV3qBeTRCdy7n3YB6X78ITIo/I9ogGG2nrs\ni+mj0R6F39Y6Y/KQzDM1ECWjsk4pxdK71JGXWZWersmI8rymbtd/WT+UKwARAQAB\nzS51bGlzZXMgR2FzY29uIDx1bGlzZXNnYXNjb25nb256YWxlekBnbWFpbC5jb20+\nwsGUBBMBCAA+AhsDBQsJCAcCBhUKCQgLAgQWAgMBAh4BAheAFiEEo2OkmSkcu8lA\n3WLkHxACevAC+LAFAmg9l54FCRDLiWQACgkQHxACevAC+LAE/g/7BmvYINuaFeQX\nHjGRXVfkcXojrNKF5/co5XpvxaNl50UOrq+tInUg23/Q2ES76VMgONUIgIUqP71d\n/09D/dehFnEeHCJhflCMjAbuZPTovjyfTPPwqKQUMLl+P4z7QAq4HKiuqP6hQW0r\nIDsRsiODmDGMXgxA3O8tIphUmgQJi1GhiZXRZh8kNAo3d4pbkhoBXXXlgm+vJVu6\nhcf2KCjciNrsqw+V9oNq8LyZytpKBdYprph6eCvaiGlGUk6PMzM+6tNBPbYJPt0v\nyVQTGvfZrHe1auEjbh/oFColO/UgHfyAKe3yc+AnKuUWyLei+imz0fTio7Oj5d5C\n5HTUQCaWTwEM0sODb05zI9EHjkpzRHyTwEuZM9gO+by5M9M8pxJ60wrUrftOgDMe\nKm8+lIXmz6mYgfoOFHAzozwQDjfSCT1Fq30pWcCb3UiBb/zYV/N1CTqjnoEmHXiB\n5dSrEzNDBmSIVvJpbY1sokOfxD8PNi0kcvNiZnxZg+ogECjPKtPx5VbEr0FYZEW7\nQddAM163jfxmnLdYdtst9CxSqB6uMiz9F1ybMp8H4QE4wbmdGziqqebRV0m4EOiJ\nrJWmJnWFzaScG1dGU+Ez3ICL3Q4JHfHiQi8tu6rRUa7nCBtA28h43H+uIoHqapOZ\nOw/ZPZtFApgGgnLyN6VT38mTgIuRq5bCwZQEEwEIAD4CGwMFCwkIBwIGFQoJCAsC\nBBYCAwECHgECF4AWIQSjY6SZKRy7yUDdYuQfEAJ68AL4sAUCZHme/QUJCyZdQwAK\nCRAfEAJ68AL4sFb+EACOc8YAcl6I3uGnRAhiu0F4tUI+ls0W+1FgMTZItkCH7Yg5\nBLsu5arxs/Jn5YtEuV2Q2RipC2RJtNf/MKtJ94ubrljZQ3Ha3UApwq4qojiIm4mM\nBlK+gKnewX76axyauXU+WC0cmpTTAhTYPpFFNG80J3aWIJa6gbuMvqnfvuA3Spwx\n/SOsmUfnpKVFc11Tf1pE+1KcvvoKlAN2Xx/xNGT6GTsgxNWNCFpDVomSV5tnNd6g\nHT1/k6nnefrC11NqzqSwy6DLNjijFZ0jn6tJFZThg2r2RQC5RZvXoM448+aeBN4k\nzr3D16ojbXvCMpqHuU2PkZUgLjw7wVSaUbe1xUv5OmseprV+4R7t6FRIcc2yfRA9\nLUdh44bmdGBJ1yxiP+eFay+NqNiK7LYo3Z/Rbcdc/KLttR6wB6l4BLZ31VP0Dm7J\nSk5VK9LlsBleifYkldI14e4GkA3qR9C23YLyiAEeUi+bd/yW1wirCFxoplx0pwCr\nHi+Gr5EgLWDia/ODfQh3ZJfRI37efaMmRqjN4FyGvQaIyqCu9/Qv9MNE9JZSw93m\n9/2kK84lH+LyCoqDmFN1WlRs+FSc7PpR401bmthtruj1zDmvwxZOB/xmSdPE2R6R\n3JO9S0DqvVuNhbv4sntegLXY9tNJzfBKFkcPm84WJkOg7TzYkOE5eyLN4aG7mMLB\nlAQTAQgAPgIbAwULCQgHAgYVCgkICwIEFgIDAQIeAQIXgBYhBKNjpJkpHLvJQN1i\n5B8QAnrwAviwBQJgthu8BQkHYtoCAAoJEB8QAnrwAviw9SsP/0VnbVs2BDS9BzzR\n8mjF7xcGGXgUJosusaDRmNHfGBgnH0SKH8TOql295TyGwzJyI4yUf/snq5YL6tUf\n5rPDFf+YqIfWkIJZ0lqxGzDqFXxV0Q1IxrxMaLDKZ0sFsV2fxXFRhpuvzGWkn7Gb\ne0EjWcHlI1a3gvdDpXV0HiH0ZwD1VAq57mooCr2UQH5A5IKgd5Kzy7z6gxBeNw5w\nq/gnxwkqON7WpAg4CXlEldL+xpS6sLTfB4apPCOOfjYL3dQTvatKZswm5UdYTgk/\nGO6Zqky2PZzRuXnoJ2vEDNTjNKtH33hRGLBrQDfYeAsrqQClrwJTK7cN40CC7Dh5\nZ23qcyuRo5SZZP6jC8VLf5+svFv+PQUZmZ+vojp8XzdGuXxCa7eeToHJOclgyA41\nMf0LJmJuaMT/3V1FHl26awrjB4RLBnDo0ULtAMFLhP29suc88BEO1HuDlV2SoJvx\nmuLyPdyA+i0r5zHxROwctQygHBaHVFX8ZSwG5+ZH7Daz08/tHk9J8mt3tR4jaBV8\nrn8RXaqg5lNcnXL28YSe3f7vsWzkODPEufR1dx4tvdCKM/Qpc4KUV9UIooX/QAeD\nU0URc+9x09CU7Ue7rh87v+a2riG3s9fNRGK5m/I8N/wbNBorf7J7TV5yNkDXs40A\nd0k7PmZYMKHxiosj1yWelPRQjokvwsGUBBMBCAA+FiEEo2OkmSkcu8lA3WLkHxAC\nevAC+LAFAl0VqLoCGwMFCQPCZwAFCwkIBwIGFQoJCAsCBBYCAwECHgECF4AACgkQ\nHxACevAC+LDNmg//aDq4im2VJLm+3wY0DNYYnkyBcRupgqkFUPQD+nhbKLvCWeLt\nrNZmi20ODZYNfhZqhvyfkoaq6NBCPSagVhU/2H/n/aLTM+y4VfYbtOFjWA8JrUyB\nwsPgIMxNoDqe1pZNAgFdly6/wS9OUbg4HyEhvTU6LzMbXHZ6ZZDfcgMMwPV3+/sw\nge4gmhTNkAF+jeiwM097Q2zLctAeH5kxXWmhUex4oWW/mP+Z2KTp7yKc1Fg3fy21\nzQ4CCyDE8lWszC+caxL6QgwRcmO5FGKGvkYTGkkGWFOa6Sfm8rJHI5XjPzXtq/+E\nyUrrvV3fxdDBJYsqM5HZt0uyaB7NTU7a4VGG6aIqjlaujZSXmHs0LZWFn5SpVmwc\nQ2/H7lK+lWzczOMMTmpQPiqPeRu0WIGZnrc2d8gVUTVKJOClCfQTFeBPSwwA1qFo\nPbZ4dNXg/TcAWEIdtwKPVq440hH10ZyYdW2POEw1tMthy/58mpxc0+W6rixpgT+D\nSEPmBdbgk4/XZOYk6sCJnp7L7CBBRXs36DTELZMzrlvTjR3weR9D32/G43Us6Se5\nyNdjKrkBsmtHYrSvwtokXpCO4tu3hVsJQ9juzsx9Dsf1WTV82VDT592K4HSh5APp\n1KJ2Z5gELlqqOOef9QRIK9EEgN15oSjXEkIRJkq2m7LHMingmvm+ST3qIxDOwU0E\naHptGwEQAKvzjhzR8jBL5Ey1CsD2kStMhyNMEGL+5m15Vzch06jmttzJX2xMDFLy\n/Vm3vdM1YnM+gQheRZpzRbYBRtJja27CBu/YJP0/PvuIW940Lvp+MGuWdg9VJ7Hq\nLjT1GQSJ4SgrkC+p7wUMtW59SeCditzRX5SIYsMryds/T8HYH8n3YyuOn0z5VjKG\nwKww77mUJp6QA9CNtNxeiELJXovg0uYp/kPfAOVck8WtCHXKFm8tZ/469/PtnT3s\njFK3/nya1zBUi2OlQhhpQwRgk+tiSKWbnQEmSIh7v5ZRfYph3pdpnYWf7eHLzF+k\nZLK3kHf0S9L0QR/xraCRvViQIeVyyf3Q5sXggfxtHIF9mXPdXkMPonT8T8Bp0IGS\nqFVKwvY8osQ945/WWEE06pmX6X0buE6tsnVZVHNdH76soFh3MKlg+hlxDTivhtk5\nuIj8S0BG7Z0YxkVM4dobUGsum5Mbkl52Zq/+RHkFGPUvp0BL3Xw0BgOk1uj5NVOQ\nS/VVN4FDkjq8iPb97JumsbxbPD3maCcM7Z8BZE1HJl0mUsqSblLLy+cARWNlWSfr\njMN2OUxhF+6a5AfndJv1PndAlGbpEd04UWaODbZ+D29DocmNKKVOuCNf0bOWZmir\noBQFzHs1CorUjg2CSZWkjoC/P1BGwWoygsYGy1QLXe2/knxCTOgVABEBAAHCw7IE\nGAEKACYWIQSjY6SZKRy7yUDdYuQfEAJ68AL4sAUCaHptGwIbAgUJA8JnAAJACRAf\nEAJ68AL4sMF0IAQZAQoAHRYhBMKyXZtCctspVluofzx4JPOaiVdYBQJoem0bAAoJ\nEDx4JPOaiVdYgWMP/i2TATu3s+8yL74Q2W7H+85QrC3nGGN8FVeDskXwbu/fdmTF\nop/6A2nPSP04f3x+OoIY+J/d1KGdk0HGEmf8DAVFJOJhc1jQ9gUteHLGfjwHXqp4\nzh8tszs/HZ2zwvgO3fVN6NlhhMX5A4sH0Obzxih/KhkwlRcBbXYYvuT6WpaM1S7B\no9jthsrY2rL0lVaHL4o3dCCRVR5FKdy2mYNlgcsEyWDmGa8Ss2CqCTaIrxNxfZS3\neASxDoV380uiR2i/KV9BLtElz/YAXShmQJ8CYmFYgzCDGlTfZBoQonRnm5d1g93H\nONB7n9Vta6pBLDvDdEJiB/Oy1G8LSowW5juQB5bLf6PZksoYmbhjcIwX+gpnklZr\nXxOTYe0S01y8a5lD9wx0L+WiKinwETRnn5XoMMrx9c1nfOqixkPAKy/nwnoOYSPY\nwLTY1GXT87taZfc3BRGkmRxcrv3sU4qrzHab8jJ0Oax53vvcHI9qmdcRBDtb8X8h\n7uXHZTu+bVRBtiFO6HhHEhY5squGzNP0YphZSdL7dXj+rBZ611MA0dmBwp27dwlA\nV26KEF8DWp780akC7lOb1g83Yag4lEofCduWSHMeaLRckD7HwDjOecLXALfIJNSS\nhPWPr5WP9kNnBjrnzU48tCxfnx8eJUMsy673S/8DStTyKH1mk2BBIbQ6kYzYuDkP\n/j7dtChcatXNpjtV0IDctbq2tPWb67cPpTEBTaiAjoC1zFYstSblQU1h9SDFMyMU\nutKlTfuqlmbiPHmSyaZyvaSVZlx1Yx8yA96Lq79ATd+CnYl8CWQDaQQ4E+i4psJp\nrSn7XgnF+RBhujZiP/jcRuTwJ1RZm2v4pNtBmAaW5ZXPyR4fKZLFsW22FJDNzLtZ\ncBBz8HPD3IGH0spUaf5PalYoNpBgh6euCWP8W0fCKyIPy6bIL5ycHuo3ErWzIHLe\nkO9gGeaSN/t1VLgdE16Gaozu8Oypx2u0c9fhR7aqYTOxPfcrekuBEevHAKxOe1bI\nEqcgqdxht3bXFvfeqx6kvmn8Y9EhGjA8W/PWraVoCrKVdHXVe47l4i/1QZU3UxnE\neAj97ArW6H/Os1cjK9K77xzCpAz8FMT7AaPQq3uReUaDqoNIMTO+tCFB2dYQYeX8\nYGgILe40bMpCnvY6zxC7UvlO+YxhZSQkF80Ytk/2eHuoLeEiM9IW/0+zxjP6SNmn\nfhlkLevudlFFxoYlg5uWH6BIKLSUF1gCRIFKj3T1OnMrDlEAkNYrA3WATxHWEYAZ\nNsZ4wS4I0oPY2bZ8ScS+2qwmcrUf4Zoq/praBJY9GYslAh29MmXmvSMuVt0SlYYW\nKdMepn86/V0vJYpLKmNHrhToycaaVIN3p69Ap5mIztWLzsFNBF0VqLoBEAC/lPmx\nQvfX2S520XOnOD0GnvqnKFUvICc+hfU9vW7o7Dy9ZdGFLRgmkrZbXCNowwPlGI66\nVSOUfwueEvmJh5BQRXIv7gkvLhC7yO7OpyqAiLVrux2K69b7Jw/y91FZZZyaOyH8\nkXdVNO7qAQ4aOTTln+DbIXa2WW1fljUktbFhSzjK3CRtVL7NUgHrFePGfETZimII\nU4ZxjtX52NLQpyoh56WoGpW9+oXe2wEGYYYcHJszKD9iZyNCpSULT7pRNFwZQ3yQ\nXNptOotYCw0L8gAmSwJ6SUge+MdLk1BGpXEji7rEvUxj99ymh3sTWqczdKAgYWtw\niis0KDpLrCtDohrc0JJxc2D2cI1FbcF+b4GA1+KGUAR9yd3+EC5yXLYPU0d3BN5a\nXjCaXCr/vWLS4/LcXBAIjzGF1Jdr1a5uQBD7JBv/4JxLCd9r9aqfU+pSUgM0+4oB\n1Pxqo+0fm7m42ALve9c+t5Yq7q9B/eHSx6sacfq7DD+Eo6NuxIZF9prl8b83uPE/\nYr0INE+Jm/DPLO9FfQYuuLZsyb3RcQ8RaArVdWMteYBke2tbAxlaWK2X+qvDqjsb\nRNzjQKZEM+ib8uWcLxQQIF8g/6OAY6JXPNJrYTMyAkRsy8regIyZcCs9KVw6+jAn\nHOXAyFURqpyDallSGd2sUFURidTqgrZIVBJ6yQARAQABwsOyBBgBCAAmAhsuFiEE\no2OkmSkcu8lA3WLkHxACevAC+LAFAmR5nv0FCQsmXUMCQAkQHxACevAC+LDBdCAE\nGQEIAB0WIQSmAjUw/FNGH+yR+ZwEzT8v3geVeAUCXRWougAKCRAEzT8v3geVeFHE\nEACsKQ79VNKKCjh7tcREWAIz1R/2Y6WQxBxA94swo0TxrNRKUgRdHCqQ9+hI0erf\namB4Wr3+6/qBdm93qTj8xZ9P+9EyKIEBpK1v7X0XDl21XpYjtvBIs5AcQYnPUrs/\nZpGb5yXTY1vI5cJg27aPwkeqEBpnFIz2JsgPQVnDLk0ltU/1pGtObIWH4JkRl6xY\nFFuGEtxdF+0XBeaOFvL5e8Ds1bLr+wRXCYa0b1o0US8t8uqWwQ/Kg4fSfT86Gjkf\nU9NtNe2LUjoKRZk4miWbC5ZvcCmS8U3/qN3+AFG5URRq86fQSSWvEqPQqmdg8E9t\nNy6KYXBCHU75hlw9zPasdc7vw3UUIqCpkohOIzdLArt+sMVklTKlhmNjCkbpguBK\n/Ef7K12JyVHnUUhyxm03sKKLALn5qBlkwlXqSLgCKPYSYSFhV9uX4ZezStceV4we\nx1mocU0EJZXzbhQiPhaIQFFXyIpubvFpw4lvrNZ085Qit0JduuEr4MUDDBt0HcQO\nS5apPpRkNYU7ZFYgINcGbt9iUWLrTsVm6kQVAXqeIKM7uJ5LpS1ADwDOdWAK4leo\nFqCReb9rcPA22raDLe8Q1PF8cADttBwX1mX9sAn6NdcBBvNemUSm8+RlL4W2g5EI\n/LboJEP5seO32vQRua0MO70/G2SlzqidbVdTi/4x4BSC5EjXD/9vlfu/y2B2lHZf\nHGQ5FJYFBsThjyoBxGU1aKE67vHZlei384B74J0dettcoDIKodmk7aE/kHHVdxhZ\nZAM7U3NUp8B4TyFQHpxRXtqVP26tqTnhsvHjQSwUIe/NVSVzn3buSVofXy9ViG0w\nTjIIFYnMUqk7aUvZJa1lqdZ2zWuSmNOjQ1UcDNRj/fp5SU8K1qiOYCyHn230VGVT\nf2UUNJn11y5/Ev2Hw3hzDwkAK+C7XhRIKE83U+tcpEs2xlPTN1glTPmKlcjj/8vr\nrgiM6nc2PKF0iHbJdargKEAJZBfECs6yUJ6qqdPGLtYPecw8XVgt9ZgFvY1JveZH\nTwxYPtuk+3WmL3Wu9Uqew2mmVFY6N0dYUE3A/RQWNTorRddAGhYVTeSOU+nSKUG3\nvh939JLc6whDHMwR2WsvKjEoL8SiC02Jf+fS/QVDk4Gyb0aYxpe0BKijGWd/AvGZ\nTaCG1w18TW69zeZKudUv1U4k2SB2Da+tx23g73GSW+gRZOLnKPtHb0T9+i2U8YKg\ntc/FlkvjF1JRltNeTbk+cB0YT+UEHegvlX7umMKqUPKD54VrmafT28B1sTbIh1ir\n9n2viPgGK+INdVp+7N6Gym0j4TdCnPg2X5/KX5MVBEGQpkRJCyJoSRh5QVbjwXf7\n5gz29ym+3kgbwS6FwUp1P1BBxrBTTsLDsgQYAQgAJgIbLhYhBKNjpJkpHLvJQN1i\n5B8QAnrwAviwBQJgthvRBQkHYtoXAkAJEB8QAnrwAviwwXQgBBkBCAAdFiEEpgI1\nMPxTRh/skfmcBM0/L94HlXgFAl0VqLoACgkQBM0/L94HlXhRxBAArCkO/VTSigo4\ne7XERFgCM9Uf9mOlkMQcQPeLMKNE8azUSlIEXRwqkPfoSNHq32pgeFq9/uv6gXZv\nd6k4/MWfT/vRMiiBAaStb+19Fw5dtV6WI7bwSLOQHEGJz1K7P2aRm+cl02NbyOXC\nYNu2j8JHqhAaZxSM9ibID0FZwy5NJbVP9aRrTmyFh+CZEZesWBRbhhLcXRftFwXm\njhby+XvA7NWy6/sEVwmGtG9aNFEvLfLqlsEPyoOH0n0/Oho5H1PTbTXti1I6CkWZ\nOJolmwuWb3ApkvFN/6jd/gBRuVEUavOn0EklrxKj0KpnYPBPbTcuimFwQh1O+YZc\nPcz2rHXO78N1FCKgqZKITiM3SwK7frDFZJUypYZjYwpG6YLgSvxH+ytdiclR51FI\ncsZtN7CiiwC5+agZZMJV6ki4Aij2EmEhYVfbl+GXs0rXHleMHsdZqHFNBCWV824U\nIj4WiEBRV8iKbm7xacOJb6zWdPOUIrdCXbrhK+DFAwwbdB3EDkuWqT6UZDWFO2RW\nICDXBm7fYlFi607FZupEFQF6niCjO7ieS6UtQA8AznVgCuJXqBagkXm/a3DwNtq2\ngy3vENTxfHAA7bQcF9Zl/bAJ+jXXAQbzXplEpvPkZS+FtoORCPy26CRD+bHjt9r0\nEbmtDDu9Pxtkpc6onW1XU4v+MeAUguSKSg/8Ciu/o/I9G+6JV+ZZyvNtmCR95gLL\na05lvNQ2BrV7dh9+azF2mTDBsO8jPFxI6yqbZxccMTkfy9OIrtsurOoxsLPg442o\nlyUfjYWNRyEKzo5YN6hrk+q6KFEFJUkmJPu3ApGYIbVFDDPs+iQVQKPw5WxpBssZ\nEnaPNT4sEfcz8xUXDp2R1zNY1tirieOEGJXEroA/ssGF6cbCr4gYH7HrUO7ZLSpE\n0ivr5njHZyjl//xCxbiJD+E2qBrBhwW3mJxFq3L3jo8R1Ijut7TY4w33QhlsfoGH\n7mpxFaoHznsT+GuH2CRxdimOTGpv8dCl+0qhvZhpqvAoZqaQGuTfBjeP//J/RdbP\nbNND+ROnv7zZReamM9JGrQXtuT51cEI7rwViv8Y43heazqRN/bM6LZQUIM3kWB57\nIMUZCiDJOKd1BD71fsU4dTM0BiyczpYpr1O9cUjGgn6h5Khkwdi+4s1ij0oQo+Hc\nXDSkeCIOg31DV0rmHUTRUeUHdPoXFEwWS1lAPJw4nwsZ5e/BuCF20Sw2lfTUyFxf\no+C1H7Ams0/QnUe9RbGeICEA3ElZeZ6hetFVggdMm1vXsWyo4+hP5YzmbW0eapRA\nS/5FNbjs3Ie9hliikjitL6ip7F7/0x8PcRu2mRnjYrdTpsNnK8h3vzgsySaSI7/O\nIG8Tn3MVI7yg2LjOwU0EaHpt/AEQAMAQRKtjJbseOA4djkpN3I26rT0Z7z3bpvCZ\nKDTB1J09zuzBf9FLP/mZTt63Y10+cH8eDqK2Jx/Jn4TxQMAlMU+5YMkDOuzdj7sB\nyBIkiinYOFG7tcQHu5jSWYxNo26rjJ+82omVMjwP0NmYHyYVpPGaN08UjV6Hwsq4\nVxZf8pKHVcQtk4tAuBsO8drJ4R2kGX3AFxmZ5DMH7Q2oxBy0O4kG2DQsSl7kF7my\nSwNwPw1Eppx2UCHtPa1r6DIL3vaUJQhrEW/z2HMS4I/HsqfrKc//hdEuWWIx3PcL\noFGqQHNfPiwLOiZqQTu3VLCwazrNfQNZpZugWwo+YK3kuN2UMp4CTybFW4o7lnyb\nhXN88+Qj1tpdf30ItHDIs2P8i9eODT6Ssxn98nmhIyZSrxlgvaTDV/fJqDsVG46B\nSdHS8h73yxlROGEEvE6g/ip7hSbFHiql8TrnQnRH2UzH+PJbmdTU16cKxR0VZ56w\nV0OXhH/iSJdNV/jKAt/HiPz+Jn6I1C35eUIJtlcMIHGue4JAxmbrGJ++GZrgG7DP\nUNz85VZo+TNzmDpG5gHV8TG6birttsqWfHyyu4ccYqdv5dOBBsrKB00r45alHMXJ\ndZ7mf1M6OQDqY/pS5MYzZSj+iDAs43gsvWuQTeU1lYDbIN69t/LmgdShTrj52dTQ\nnFTBAn81ABEBAAHCwXwEGAEKACYWIQSjY6SZKRy7yUDdYuQfEAJ68AL4sAUCaHpt\n/AIbDAUJA8JnAAAKCRAfEAJ68AL4sLtxD/9EGdh2RiWB3WDeCy+6VE2fE1a1j2qG\nb1I9MzaagGIjNfNLQa0ZRd4C8F2PxMq44g9pJT14Ti/TydW8UnavcO2eg5AP+mrO\nP4bF8I+mtx1YtnyDPOBPtaxFXc1h1qF70KDyzQJl9C3ni/NrbvI8TTyh7JjFEqfy\ng5PU+m2TBwoK+cQoAVb6NEA9bAzKsayqVg596E4A3VEn8LkiXshe96MGXwENCZbU\nJhU1+C5M+q2XUi4BwfnbccgW3f67HyPEYt1dyYuQD18RM2I61yvUfCS9UMjZuBv3\nQKERDap46x6fg7nfq7NZqBB4Ktb0pp//NJJdP8eP7zs+tbuLEDvLF3+RhiBUrR2d\nWx7qZLM1JRqHd85ttvB1xK7f/38TE7J2STpIpHlBgWroqWUYbTw3hiIfN9pNSike\nM8hKjZ+w58HrXrx8gxN0tq60c9tAsxy7wpZmvufn06T9AaqPGnArfh3mAzk4G9jG\n15JcGO5YKrE1M9y0pqyBgdku+zp87D8TEuWBa3GPHMVqkwz5Tm/ovpa6ms2KiuNK\n9qVYb8JaUg5AxOnkxJSjnomRCVfTf6yccexdmE4EEkUNhFj/6Y+UA4WCxhAS4Gra\nLDARUWnKPkw2YY4m7cWPDHzXF+pN3KHLej+u1O+0y1q9OmpQ0yogo1fnzmeIHvJY\niYmSNsSq9FUzTw==\n=CCuY\n-----END PGP PUBLIC KEY BLOCK-----\n"
  },
  {
    fingerprint: "C82FA3AE1CBEDC6BE46B9360C43CEC45C17AB93C",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmQINBF222c0BEAC/wIiI7EYmA7yprNa/0en2leF+CrF09BlCItTHH5IgjSLGq2tI\nBi3hIhf7TitDlu6GphHlFjvhj6UDgdEmr0itcoOLRhtER6WlmMaXtS+im5fPSLWW\nskZSAh1YC3iqOQCErkAnVFUWY5nUbWfxgv0pKrc5GTT2RkiD6ngor5YIAkRaYQ+n\nniHsekUYOuLln0p4n/K0/iRw5NMok9Q2FwlEj7H0kCfDPuqsgfEoDXoVv8QSVIpB\n1gdOQ7e2MeMAB6U5o0OjqzMxPUrIkDmgGIBvCgcCN33lMNO4DWlhr3vF90EhKvWP\nLy4kTa4Gctt9f5kICzb7AYZJG7+F8hrVHpbF0fXzTgZsO/BBf4ERTMKGfj7ZXq7e\nGARTfDgzR9yxWfxfo47jUd8amVk/qj9O94lIPobEUeP7SKPy2jIRTx04HcdMDPAF\nokzJf1cwCghc19mN+ro31rcnud0Za0EM7Yxq89GHvHiUEzxj2XWny3n583V4Lh6c\n2bAm0tcqmJlLholeFo3qW/nBSCde0BjwfamKd4KB80tsF8Qu6OdahFT8ybaCA2ls\ndcks9uAXXqwyTmXhwe22CHk/919Ubk0DFPozgj0AaDf+vQz+lKxDUuY0FaSEo3sP\nnw7JmG1fdz2jAw0UvK4xGrYE8nTlF85mOBhV7zjwW57b9x07Og0zilqZhwARAQAB\ntB1SaWNoYXJkIExhdSA8cmxhdUByZWRoYXQuY29tPokCOQQTAQIAIwUCX3X/5wIb\nAwcLCQgHAwIBBhUIAgkKCwQWAgMBAh4BAheAAAoJEMQ87EXBerk8y0gQALZv85ID\neHIDsbf05A3q5G614MQzRuU3rXBlLpTEv6DJorQll3hhmvRU4aQzX2D3JTzOAb8W\nsu+cHUXJvU11rCIsAQN3L5yWEG11hld/oDG3j5S0sM+/3YvqKjluWhQpYvOrTQUR\noJqn5UvKNzZ68cWgQDJOS3XVw5SLstB3ctoa3me0sSkSVs7Gy9L2SJUnnc33GGEr\nUJCo7u/0eD5+ihNnP4buga+xd8w4zqe9gEzh8BZMi+soAv2kNC4wlMbErJUh0Msq\nLTEJKmbNsVeGX0gwjlJR0sPGbfNWlN4lw6xAljFeRjRJg59Z9gk5P5+UHabUZLFk\n9U98dj/8tclmxoa9ceMW1VVOBcpVskhUpF7DK7j0ojjz9iRXXWIxkn5dgnAP58eK\n+WZtSQ5lBbzyLFFlr5c51/FZoFurVACWymHNiyA3Xg5tsv2e7a31T1oPC0K9T3Zx\nnavSgnx0Gb0SRJM2W0kJwIjdX61iHN8yisnD4+DMHWGZmNgPN/tVhpSVKVKJC1do\nWlDgaoi2agnRtgfI0G9Em1CN7yHBCRpWaVERAaP/+uBogAwWOZFNgQjwVtU6jZYz\noLgazKbQXDf859eJ6C6AwWxrBiMMsdLsuQoFTmAztZS3efbLXU0qO4NkQ5QpEMP/\n9U6873G4QApdzEHojTyTt18ffmvZjkzpbj7WtB9SaWNoYXJkIExhdSA8cmljbGF1\nQHVrLmlibS5jb20+iQJRBDABCAA7FiEEyC+jrhy+3Gvka5NgxDzsRcF6uTwFAmDR\nt8QdHSBDaGFuZ2VkIGVtcGxveWVyIDIwMjAtMTAtMDEACgkQxDzsRcF6uTyfNA/+\nIchjvyChF8f5CEIKvfT46yg3JrCl8sETf6cTR+ZY6ZleVgHD4/AM6yZXDg6B3gfj\nUgZMpp1fu76N1zY+OQ6fPH9hgOGEsfKX//n5AJCCxhESXPlxQ7rvAkOLqUa8UsML\nI8ueh19Rv+afEL4Z7l+mJF3HjGZAInVhbXg7OBp9x2Y1YhyGQe074bT1gX7UPdfT\nPmmkT7cD92ec1uxJVSYbG4UzUZb46fZSUmgyRAlz3sTng2y7an9t/auzPNrzm+DC\nSplupDqwu07MrfiKUnGfJs6C0tx9LGY6KQQKZR5yCVqp+bWhRuFd04e8gIX2qq34\nvgU+GbulJoz63OJ3tu1igouoVnS7OwoYrEIiWZI3agzkb0VvpAlqVInOrXmZtvFn\nV3wLW7RfXf6sO3sSjgVBGCunxNasbaTCtUk1jpiMQKZpg1LwSEcLEAXt5wIDZuWl\n827/CHSEuLqJNkJsTRYXZe/hXvWm09OGSPQglcAeRH9fytWxBBMd82LRcsuYw/b6\ndxw9qkwaLEZKN2vtvdJYu3BrS4PndU5Z2T530rdpign07ZpIDPvxElJ8KuFRgikN\nFujKeAcMQ+PaZVWXBTEXsmqVJNPpLcun+Rb+ufpiwhehlqbnhdyqF40Rxivf2pk+\ngy0bKrCl+AEYiqJ+dKpUs50PYApvQCoKq6eVjoEnsACJAk4EEwEKADgWIQTIL6Ou\nHL7ca+Rrk2DEPOxFwXq5PAUCXbbZzQIbAwULCQgHAgYVCgkICwIEFgIDAQIeAQIX\ngAAKCRDEPOxFwXq5PGi/D/4yqrdmfkGqJBDHXfE6wnbm2+rtpr0F587CFtKeC7P9\nlJzDBXGvU22nf4pYB1c+UsLRvM+l3pQAfxJe8lg1fc6Phso1cb9WVquqHhkPDT+c\nlgkGV8c0M9T2lRpDOLXmn7UfoqVq6aGCI7fqVf6mq0YCcprsAx6cPFd6G6jF6qEq\nMaw7Yx+6gESRymI2FbifEHAEOWZHcS/H+itRN6OQG76n5W/PmVO8bsCqxTQlTqLS\nARX7bMFVI/J/F00DNjqI2sWzNx2FLsEbfG+NSrnGmun/Dz0M//TTwpAORTdQ5xGF\nHcxNCsuNeRHVvbArP7NXIydMl5mBCs8W9fAZkNVchiVVgMovn+APA0/zhCjw/+I6\nEwGnPtOYzENcriKPF/5ZTrv/moGVWktfdgTO8Ygbx2Z4953U0JMAQc88CyY1Rnw7\n5S/tjmT+hwlGMb+YKiwq9+P3Zo5+9dPHz+aL4M5gskZDBP2Iu+c0ixgukoKdYf8d\nmje7UsuF2RvW0y0Z/wIhNSo6/N/hYr6i5cMoDeZ6zMVZZEyFPx/JnvAX6B7t+7Br\nMNFRtjvG9TNt5P4BkoBy0fL5Admid/oWlDLz6posj5ayfjb4ihB91BI1ORaqG8oL\nAUC6C1vb8dmvCPGIyM0pmJnALc5/glnDNqyOVRrYAQXowNrlVPdbX3dYbZ0ooGAe\nwbQhUmljaGFyZCBMYXUgPHJpY2hhcmQubGF1QGlibS5jb20+iQJUBBMBCgA+AhsD\nBQsJCAcCAiICBhUKCQgLAgQWAgMBAh4HAheAFiEEyC+jrhy+3Gvka5NgxDzsRcF6\nuTwFAmhcK9QCGQEACgkQxDzsRcF6uTzocw/9HMMhhddNoJeqOAFnKSKcKm5uw1cc\ngTezizurj6W7GGKmJAvzLHz9gD+xz3TjAe+E4ZAkQNF2x0OmuEiHN1ST3lqtmF1J\nfz3C1/WvtTTm03h6t5NQRtBzCLhXW7mH6Qbof8yI3pozM9t/mhmvkkr7FjJxC8cO\nA8VbNXIVChZrRBrQZXfr06PkjDg7qEzSKZgDA10oSBJexZksf8g1L0D7NuEUu3dL\ngwrL2+FlT3RCmEEhEei//V4gTbwA2DXjgro556vVv1SlgJWOsaD3228XT05jSta7\njKswMyhS/U+/e7rt3BWhm/sxdHpZXOnQ0tqB8/veu4aI79DFTP//oDI45xwXXFSw\nZwF9GEvOlX1q5ZUA4eS2mxY1hHrj7Lo9VZwW1cZou5msqKXpe6+CLcSjPbIPT51V\nVFTbmx9ps+0sxCa2cbNu/DvOlxAmZj2c9ceW4fsAiS4m8K4Z0nM8yy+t+2JHh8d4\n/GpkLMMWdYGq3xTxRS4mCekEZ28LWvwjo9/X06UvSGSu+Z47VxmR7oVeSIt8gPw0\n73gAYz4gb+cXTfAm+LOk5i4j564Ixqh5pIkjwasMQS5vlswWETq1hmDsCDCNMgLI\nbbQYlUQgCFClPl+i4TXfWc7b0K3AUSjeThG4ZpsjDhhAl/uD6ykNMugZt66XEJoD\nOvzI76MwP0rwuX25Ag0EXbbZzQEQAL9YA50WXd+iCK2rTlDk4Pv8piGkBu92CJ8Z\nlbP37AriS0xKYm78sWFqRwflFoerUwdPbC7PV5FuslRC3Y7T2T7uJOU08YEue5nC\nXgLJxnbtpjCKoLlgDWgLgLcmtfQnQrZkIZmYQ6zlTFHrJZ+Mg29ku/JeZ7HHB3EP\ndQoFd0EIJJJy5IUhJA10xnjND3RrSaApS0Q7swui8LXNOtLa/tpGXF/0OA6OjIXB\nxuT8lgTTUtk6zz+ESw0BgI+GnYZmL65m/PSfTVd79PujWhP3e/OmDti8JxWVsvjh\ntbmS2ZNuQEKAvGJS/ZoMrap2cuA7OrDM0/Ndoq9dft5yhWZbkwBNevPwXSo9ZVgt\nK+mZyVrQPKTfPusjF27HwPw1xrSvj1h1b1bAlg19FJTTAv5GqOePlnbgUlPvJYt9\nR3gipBy2ZIwWV9dfRZe848dz3dReD/+q1fNkQJJC76pv7T0CboEMHvKryKfsKNp6\nTHyHWRE472kkQZ7qF2ssxu3d+JHFvn+KEAmIbR+UfS5hnENVallHXRU4gtEAae8c\nBlXNnP8swzO6BkgGqsERtvATTdb8xjRSUIcqPxv7EIRG57lnEHuGr6N1Xa6FAxTm\nhOy27AlmnbQyaJmpDMe5s5XHApUbRA4Mq1qSbcOFNml3zUVKnCXaXY0B6MM5F3RP\nhRnx9LHRABEBAAGJAjYEGAEKACAWIQTIL6OuHL7ca+Rrk2DEPOxFwXq5PAUCXbbZ\nzQIbDAAKCRDEPOxFwXq5PLlHD/9kI4bENYzm/IE1EK0zp48LZCsaeZGZ/hyW0qJ9\nlnLyXKRmilHAeLmD+tRXEnCOzmFwqftJpQJditx79uoyUiTiOA/yexia4/hrItZ8\n+E7lXQmvA6vEFRMNZ+5+TtlOMMS8BL1kdyJIC589nDZorA8l8401e9nAGVtowhk/\njWpF3tuRfb7sVKvvWpzee/EJ1ntmUXi8FrhflMhBJafQaRdLFnrGTjr3iwh05TDE\nAbpwzTfZQkj6YljJAFz+QwNZV9mK9hGzq1ExGo3B7EXdY7qelQIYTEByPXkRXa9j\ntUYJZOKX12hyCYfONIFFcZcNryxbF+X7UtCnTrgyK8LZ3L1t2xKOxumvoeLnfOqX\nWdizm25eu1vaBKSmdYwwC9z9DYZqImYtOksLQoolqEh0LcqJBKJuItMKmDsBW5EB\n5IFinbpmzxa2X4rvX7qNNQ46ky0sJzLW+bollsrn40S021IUyXq/FsisJTyFz7Nd\neTvEgr8uvOZJf++r9oEZw48siZNqjvPsejQjacu9UyXM0dCnJSaOm8OnZy8TpRB/\nibYKg149T1Y2+JrwHaXdKiM0U4k3a9X+TjA8BCV0+m3eY97cuFqXItaEGg/3FJyf\n9l5FS1bmjbondfTk3+rBsZ/tzDds+Jw2ir2mncO1jXgVls8xieBGoRWvH1N7nSSM\nNBG2Fw==\n=Cg9A\n-----END PGP PUBLIC KEY BLOCK-----\n"
  },
  {
    fingerprint: "DD792F5973C6DE52C432CBDAC77ABFA00DDBF2B7",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmDMEZAFttBYJKwYBBAHaRw8BAQdA9UUQNclFp0rIrgtQnNw6BgjDINkFPoVbuS4H\nsQNEf+e0LEp1YW4gSm9zw6kgQXJib2xlZGEgPHNveWp1YW5hcmJvbEBnbWFpbC5j\nb20+iJMEExYKADsWIQTdeS9Zc8beUsQyy9rHer+gDdvytwUCZAFttAIbAwULCQgH\nAgIiAgYVCgkICwIEFgIDAQIeBwIXgAAKCRDHer+gDdvyt3PYAP9A8XbvZYT+N7k9\n2xnRMfrAUep6TLfWbx9uf7k/hm/+KAEAmqUYV1afcuwU2xXE5I8m25VMnCEKFFEF\n52tW2baWkQW4OARkAW20EgorBgEEAZdVAQUBAQdAtwscgbxby3vew2hn9F+KlVPL\nvFBPjnvODcnsqlO2mXQDAQgHiHgEGBYKACAWIQTdeS9Zc8beUsQyy9rHer+gDdvy\ntwUCZAFttAIbDAAKCRDHer+gDdvytzxaAQDvYX4o1Y6R30bYwIXemGgbO8GlCkgk\n5it7MjeSk8vUygEApE5zIi5OtP8TlPiMgu2MoJbIltqqDCKWTtHPIQRNIwk=\n=IisY\n-----END PGP PUBLIC KEY BLOCK-----\n"
  },
  {
    fingerprint: "F97B429D4DB00B9643F6A4C645D265CD0412B8B5",
    armored: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmDMEaxpoSRYJKwYBBAHaRw8BAQdAlcJS2kmnyERIiWKo1Ct1/2Vn0r9+Y9SbPjjI\n8T3zJNO0Kk1hcmNvIElwcG9saXRvIDxtYXJjb2lwcG9saXRvNTRAZ21haWwuY29t\nPoi1BBMWCgBdFiEE+XtCnU2wC5ZD9qTGRdJlzQQSuLUFAmsaaEkbFIAAAAAABAAO\nbWFudTIsMi41KzEuMTIsMCwzAhsDBQkDwmcABQsJCAcCAiICBhUKCQgLAgQWAgMB\nAh4HAheAAAoJEEXSZc0EEri1PFsBAMlSmq4eXiQkEE21MnMRWAMMCEpm+8ZTiJlE\nPNSUkG4VAP4h+wpbEWkG9G1HXMUdeIt+fcJYYgRmlbeNkWto3E8XBg==\n=Jcz0\n-----END PGP PUBLIC KEY BLOCK-----\n"
  }
];

// src/openpgp.ts
import { fileURLToPath } from "url";
async function loadOpenpgp() {
  if (false) return null;
  const file2 = new URL("./openpgp.mjs", import.meta.url);
  try {
    return await import(file2.href);
  } catch (err) {
    throw new Error(`could not load ${fileURLToPath(file2)}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

// src/runtime.ts
import { createHash as createHash2 } from "crypto";
import { access as access2, chmod as chmod2, copyFile as copyFile2, mkdir as mkdir7, readFile as readFile7, readdir as readdir3, readlink, rename as rename5, rm as rm6, stat as stat2, symlink as symlink2, writeFile as writeFile6 } from "fs/promises";
import { execFile as execFile3 } from "child_process";
import { homedir as homedir3 } from "os";
import { join as join6 } from "path";
import { promisify as promisify3 } from "util";
var exec2 = promisify3(execFile3);
var RETRY_AFTER_MS = 6 * 60 * 60 * 1e3;
var LOCK_STALE_MS = 10 * 60 * 1e3;
function dataDir() {
  return join6(homedir3(), ".claude", "plugins", "data", PLUGIN_DATA_DIR_NAME);
}
function runtimeDir() {
  return join6(dataDir(), RUNTIME_DIR_NAME);
}
function pluginRuntimeDir() {
  return runtimeDir();
}
function runtimeNodePath(platform2 = process.platform) {
  return join6(runtimeDir(), nodeBinRelativePath(platform2));
}
function canonicalNodePath() {
  return join6(runtimeDir(), RUNTIME_INTERPRETER);
}
function failureMarkerPath() {
  return join6(dataDir(), "runtime-install-failure.json");
}
async function readFailure() {
  try {
    const raw = JSON.parse(await readFile7(failureMarkerPath(), "utf-8"));
    if (typeof raw.at !== "number") return null;
    if (raw.pin !== NODE_PIN) return null;
    return { at: raw.at, reason: String(raw.reason ?? ""), permanent: raw.permanent === true, pin: raw.pin };
  } catch {
    return null;
  }
}
async function recordFailure(reason, now, permanent = false) {
  try {
    await mkdir7(dataDir(), { recursive: true });
    await writeFile6(failureMarkerPath(), JSON.stringify({ at: now, reason, permanent, pin: NODE_PIN }), "utf-8");
  } catch {
  }
}
async function isRuntimeInstalled() {
  try {
    const { stdout } = await exec2(canonicalNodePath(), ["-v"], { timeout: 1e4 });
    return stdout.trim() === `v${NODE_PIN}`;
  } catch {
    return false;
  }
}
async function acquireLock2(dir, now) {
  const lock = join6(dir, ".provision-lock");
  try {
    await mkdir7(dir, { recursive: true });
    await mkdir7(lock);
  } catch {
    try {
      const age = now - (await stat2(lock)).mtimeMs;
      if (age < LOCK_STALE_MS) return null;
      await rm6(lock, { recursive: true, force: true });
      await mkdir7(lock);
    } catch {
      return null;
    }
  }
  return async () => {
    await rm6(lock, { recursive: true, force: true }).catch(() => {
    });
  };
}
async function runningVersion(node2) {
  try {
    return (await exec2(node2, ["-v"], { timeout: 1e4 })).stdout.trim();
  } catch {
    return null;
  }
}
async function copyTree(src, dst) {
  await mkdir7(dst, { recursive: true });
  for (const entry of await readdir3(src, { withFileTypes: true })) {
    const from = join6(src, entry.name);
    const to = join6(dst, entry.name);
    if (entry.isSymbolicLink()) await symlink2(await readlink(from), to);
    else if (entry.isDirectory()) await copyTree(from, to);
    else {
      await copyFile2(from, to);
      await chmod2(to, (await stat2(from)).mode);
    }
  }
}
async function swapIn(tree) {
  const target = runtimeDir();
  const retired = `${target}.old-${process.pid}`;
  await rm6(retired, { recursive: true, force: true });
  let hadPrevious = false;
  try {
    await rename5(target, retired);
    hadPrevious = true;
  } catch {
  }
  try {
    await rename5(tree, target);
  } catch (err) {
    if (hadPrevious) await rename5(retired, target).catch(() => {
    });
    throw err;
  }
  await rm6(retired, { recursive: true, force: true });
}
async function followSharedRuntime(staging, now) {
  const pointer = await readPointer();
  if (!pointer) return null;
  const source = runtimePath(pointer.runtime);
  try {
    await access2(join6(source, ".ok"));
  } catch {
    return null;
  }
  const want = `v${pointer.runtime.replace(/^node-v/, "")}`;
  if (await runningVersion(canonicalNodePath()) === want) return { ok: true, alreadyInstalled: true };
  const release2 = await acquireLock2(dataDir(), now);
  if (!release2) return { ok: false, skipped: true, reason: "another session is installing the runtime" };
  try {
    const tree = join6(staging, pointer.runtime);
    await rm6(staging, { recursive: true, force: true });
    await copyTree(source, tree);
    await rm6(join6(tree, ".ok"), { force: true });
    const reported2 = await runningVersion(join6(tree, RUNTIME_INTERPRETER));
    if (reported2 !== want) throw new Error(`the copied runtime did not run (reported "${reported2 ?? ""}")`);
    await swapIn(tree);
    await rm6(failureMarkerPath(), { force: true });
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : String(err) };
  } finally {
    await rm6(staging, { recursive: true, force: true }).catch(() => {
    });
    await release2();
  }
}
async function provisionRuntime(deps = {}) {
  const live = deps.live ?? pluginHandoffLive();
  const platform2 = deps.platform ?? process.platform;
  const arch = deps.arch ?? process.arch;
  const fetchFn = deps.fetch ?? globalThis.fetch;
  const extract = deps.extract ?? extractArchive;
  const now = deps.now ?? Date.now;
  const staging = join6(dataDir(), `.staging-${process.pid}`);
  try {
    await sweepAbandoned(dataDir());
    await sweepAbandoned(runtimeDir(), /^node\.tmp-(\d+)$/);
    if (live) {
      const followed = await followSharedRuntime(staging, now());
      if (followed) return followed;
      if (await runningVersion(canonicalNodePath())) {
        await rm6(failureMarkerPath(), { force: true });
        return { ok: true, alreadyInstalled: true };
      }
    }
    if (await isRuntimeInstalled()) {
      await rm6(failureMarkerPath(), { force: true });
      return { ok: true, alreadyInstalled: true };
    }
    try {
      const { stdout } = await exec2(runtimeNodePath(platform2), ["-v"], { timeout: 1e4 });
      if (stdout.trim() === `v${NODE_PIN}`) {
        await ensureCanonicalName(runtimeDir(), platform2);
        if (await isRuntimeInstalled()) {
          await rm6(failureMarkerPath(), { force: true });
          return { ok: true, alreadyInstalled: true };
        }
      }
    } catch {
    }
    const failure2 = await readFailure();
    if (failure2?.permanent) return { ok: false, skipped: true, reason: failure2.reason };
    if (failure2 && now() - failure2.at < RETRY_AFTER_MS) {
      return { ok: false, skipped: true, reason: failure2.reason };
    }
    const artifact = deps.artifact ?? nodeArtifactFor(platform2, arch);
    if (!artifact) {
      const reason = `no pinned runtime for ${platform2}-${arch}`;
      await recordFailure(reason, now(), true);
      return { ok: false, reason };
    }
    const release2 = await acquireLock2(dataDir(), now());
    if (!release2) return { ok: false, skipped: true, reason: "another session is installing the runtime" };
    try {
      const res = await fetchFn(nodeDownloadUrl(artifact));
      if (!res.ok) {
        const reason = `download failed (${res.status})`;
        await recordFailure(reason, now());
        return { ok: false, reason };
      }
      const bytes = Buffer.from(await res.arrayBuffer());
      const actual = createHash2("sha256").update(bytes).digest("hex");
      if (actual !== artifact.sha256) {
        const reason = `checksum mismatch (expected ${artifact.sha256}, got ${actual})`;
        await recordFailure(reason, now());
        return { ok: false, reason };
      }
      try {
        await rm6(staging, { recursive: true, force: true });
        await mkdir7(staging, { recursive: true });
        const archivePath = join6(staging, artifact.file);
        await writeFile6(archivePath, bytes);
        await extract(archivePath, staging);
        const unpackedName = artifact.file.replace(/\.(tar\.gz|zip)$/, "");
        await ensureCanonicalName(join6(staging, unpackedName), platform2);
        await swapIn(join6(staging, unpackedName));
        await rm6(failureMarkerPath(), { force: true });
        return { ok: true };
      } finally {
        await rm6(staging, { recursive: true, force: true });
      }
    } finally {
      await release2();
    }
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    await recordFailure(reason, now());
    return { ok: false, reason };
  }
}

// src/node-update.ts
var execFileP2 = promisify4(execFile4);
var DIST = "https://nodejs.org/dist";
var DAY_MS = 24 * 60 * 60 * 1e3;
var RETRY_AFTER_MS2 = 6 * 60 * 60 * 1e3;
var INDEX_FILE_KEY = {
  "darwin-arm64": "osx-arm64-tar",
  "darwin-x64": "osx-x64-tar",
  "linux-arm64": "linux-arm64",
  "linux-x64": "linux-x64",
  "win32-x64": "win-x64-zip",
  "win32-arm64": "win-arm64-zip"
};
var followPluginRuntime = async () => {
  if (pluginHandoffLive()) await provisionRuntime({ live: true });
};
function defaults2() {
  return {
    fetch: globalThis.fetch,
    now: Date.now,
    platform: process.platform,
    arch: process.arch,
    major: Number(NODE_PIN.split(".")[0]),
    releaseKeys: NODE_RELEASE_KEYS.map((k) => k.armored),
    extract: extractArchive,
    run: async (file2, args) => (await execFileP2(file2, args, { timeout: 3e4 })).stdout,
    followPlugin: followPluginRuntime
  };
}
function parse3(v) {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(v);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}
function compare(a, b) {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}
var show = (v) => v.join(".");
function chooseCandidate(index, major, fileKey, floor, allowed) {
  if (!Array.isArray(index)) throw new Error("index.json is not a list of releases");
  let best = null;
  for (const entry of index) {
    const e = entry;
    const v = typeof e.version === "string" ? parse3(e.version) : null;
    if (!v || v[0] !== major || !Array.isArray(e.files) || !e.files.includes(fileKey)) continue;
    if (floor && compare(v, floor) <= 0 || !allowed(v)) continue;
    if (!best || compare(v, best) > 0) best = v;
  }
  return best;
}
async function verifySignedShasums(asc, armoredKeys) {
  const openpgp = await loadOpenpgp();
  const message = await openpgp.readCleartextMessage({ cleartextMessage: asc });
  const verificationKeys = await Promise.all(armoredKeys.map((armoredKey) => openpgp.readKey({ armoredKey })));
  try {
    const { data, signatures } = await openpgp.verify({ message, verificationKeys, expectSigned: true });
    await signatures[0].verified;
    return data;
  } catch (err) {
    throw new Error(`signature check failed: ${err instanceof Error ? err.message : String(err)}`);
  }
}
async function getOk(fetchFn, url2) {
  const res = await fetchFn(url2);
  if (!res.ok) throw new Error(`download failed (${res.status}): ${url2}`);
  return res;
}
async function record3(state, at, ok2, message) {
  state.lastResult = { at, ok: ok2, message };
  await writeUpdateState(state);
}
async function updateNode(overrides = {}) {
  const d = { ...defaults2(), ...overrides };
  const lock = await acquireUpdateLock(d.now());
  if (!lock) return { status: "busy" };
  const staging = runtimePath(`.staging-${process.pid}`);
  let currentVersion = "unknown";
  try {
    const pointer = await readPointer();
    if (!pointer) throw new Error("the shared install is damaged; run the installer again");
    currentVersion = pointer.runtime.replace(/^node-v/, "");
    const current = parse3(currentVersion);
    if (!current) throw new Error(`unrecognised runtime ${pointer.runtime}`);
    await recordCheckStarted(d.now());
    const state = await readUpdateState();
    try {
      const key = `${d.platform}-${d.arch}`;
      const artifact = NODE_ARTIFACTS[key];
      const fileKey = INDEX_FILE_KEY[key];
      if (!artifact || !fileKey) throw new Error(`no Node build is published for ${key}`);
      const channel = state.channel?.file;
      const major = channel?.node_major ?? d.major;
      const max = channel?.node_max ? parse3(channel.node_max) : null;
      const permitted = (v) => (!max || compare(v, max) <= 0) && !channel?.node_deny?.includes(show(v));
      const signedMove = current[0] !== major || !permitted(current);
      const high = state.nodeHigh ? parse3(state.nodeHigh) : null;
      const floor = signedMove ? null : high && high[0] === major && compare(high, current) > 0 ? high : current;
      const index = await (await getOk(d.fetch, `${DIST}/index.json`)).json();
      const candidate = chooseCandidate(index, major, fileKey, floor, (v) => permitted(v) && !state.held.includes(show(v)));
      if (!candidate && signedMove) throw new Error(`no Node ${major} release is allowed by the update channel`);
      if (!candidate) {
        await record3(state, d.now(), true, `Node is up to date (v${currentVersion}).`);
        return { status: "up-to-date", version: currentVersion };
      }
      const version2 = show(candidate);
      const name = `node-v${version2}`;
      const archive = artifact.file.replace(NODE_PIN, version2);
      const asc = await (await getOk(d.fetch, `${DIST}/v${version2}/SHASUMS256.txt.asc`)).text();
      const shasums = await verifySignedShasums(asc, d.releaseKeys);
      const line = shasums.split(/\r?\n/).find((l) => l.endsWith(`  ${archive}`));
      const expected = line?.split(/\s+/)[0];
      if (!expected || !/^[0-9a-f]{64}$/.test(expected)) throw new Error(`${archive} is not listed in the signed checksums`);
      const bytes = Buffer.from(await (await getOk(d.fetch, `${DIST}/v${version2}/${archive}`)).arrayBuffer());
      const actual = createHash3("sha256").update(bytes).digest("hex");
      if (actual !== expected) throw new Error(`checksum mismatch (expected ${expected}, got ${actual})`);
      await rm7(staging, { recursive: true, force: true });
      await mkdir8(staging, { recursive: true });
      const archivePath = join7(staging, archive);
      await writeFile7(archivePath, bytes);
      await d.extract(archivePath, staging);
      const unpacked = join7(staging, archive.replace(/\.(tar\.gz|zip)$/, ""));
      await ensureCanonicalName(unpacked, d.platform);
      const node2 = join7(unpacked, nodeBinRelativePath(d.platform));
      const reported2 = (await d.run(node2, ["--version"]).catch(() => "")).trim();
      const client = (await d.run(node2, [join7(clientPath(pointer.client), "granthiaai.js"), "--version"]).catch(() => "")).trim();
      if (reported2 !== `v${version2}` || !(client === pointer.client || client.startsWith("Granthia CLI"))) {
        throw new Error(`the downloaded runtime did not run (reported "${reported2}")`);
      }
      await rm7(runtimePath(name), { recursive: true, force: true });
      await rename6(unpacked, runtimePath(name));
      await markOk(runtimePath(name));
      await switchRuntime(name, d.now());
      const after = await readUpdateState();
      const prevHigh = after.nodeHigh ? parse3(after.nodeHigh) : null;
      if (signedMove || !prevHigh || prevHigh[0] !== candidate[0] || compare(candidate, prevHigh) > 0) after.nodeHigh = version2;
      await record3(after, d.now(), true, `Updated Node to v${version2}.`);
      await d.followPlugin();
      await cleanupRuntimes(d.now());
      return { status: "updated", version: version2, previous: currentVersion };
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      await record3(await readUpdateState(), d.now(), false, reason);
      return { status: "failed", version: currentVersion, reason };
    }
  } catch (err) {
    return { status: "failed", version: currentVersion, reason: err instanceof Error ? err.message : String(err) };
  } finally {
    await rm7(staging, { recursive: true, force: true }).catch(() => {
    });
    await lock.release();
  }
}
async function rollbackNode(now, followPlugin = followPluginRuntime) {
  const lock = await acquireUpdateLock(now);
  if (!lock) return { ok: false, busy: true };
  try {
    const pointer = await readPointer();
    const state = await readUpdateState();
    const previous = state.previousRuntime;
    if (!pointer || !previous || previous === pointer.runtime) return { ok: false };
    try {
      await switchRuntime(previous, now);
    } catch {
      return { ok: false };
    }
    const after = await readUpdateState();
    const from = pointer.runtime.replace(/^node-v/, "");
    if (!after.held.includes(from)) after.held.push(from);
    delete after.previousRuntime;
    await writeUpdateState(after);
    await followPlugin();
    return { ok: true, from, to: previous.replace(/^node-v/, "") };
  } finally {
    await lock.release();
  }
}
function shouldCheckInBackground(state, now, opts) {
  if (opts.env.GRANTHIAAI_NO_AUTO_UPDATE === "1" || opts.autoUpdateConfig === false) return false;
  if (state.lastCheckAt === void 0) return true;
  const wait = state.lastResult && !state.lastResult.ok ? RETRY_AFTER_MS2 : DAY_MS;
  return now - state.lastCheckAt >= wait;
}

// src/session-sync.ts
import { readFile as readFile8, writeFile as writeFile8, rm as rm8 } from "fs/promises";
import { basename } from "path";

// src/jsonl-parser.ts
function parseJSONL(raw) {
  const results = [];
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      results.push(JSON.parse(trimmed));
    } catch {
    }
  }
  return results;
}
function renderToolResult(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map(
      (b) => typeof b === "string" ? b : typeof b?.text === "string" ? b.text : ""
    ).filter(Boolean).join("\n");
  }
  return "";
}
function renderContent(content) {
  if (typeof content === "string") {
    return content;
  }
  if (!Array.isArray(content)) return null;
  const parts = [];
  for (const block of content) {
    switch (block.type) {
      case "text":
        if (block.text) parts.push(block.text);
        break;
      case "thinking":
        if (block.thinking) parts.push(block.thinking);
        break;
      case "tool_use":
        parts.push(
          `[tool: ${block.name ?? "unknown"}] ${JSON.stringify(
            block.input ?? {}
          )}`
        );
        break;
      case "tool_result": {
        const rendered = renderToolResult(block.content);
        if (rendered) parts.push(rendered);
        break;
      }
    }
  }
  return parts.length > 0 ? parts.join("\n") : null;
}
function isToolResultLine(content) {
  return Array.isArray(content) && content.some((b) => b.type === "tool_result");
}
function canonicalTimestamp(raw) {
  if (raw === void 0) return (/* @__PURE__ */ new Date()).toISOString();
  if (ingestChunk.shape.timestamp.safeParse(raw).success) return raw;
  const instant = new Date(raw);
  return Number.isNaN(instant.getTime()) ? raw : instant.toISOString();
}
function filterConversationTurns(lines2) {
  const turns = [];
  for (const line of lines2) {
    if (line.type !== "user" && line.type !== "assistant") continue;
    if (line.isMeta) continue;
    if (!line.message?.role || !line.message?.content) continue;
    const content = renderContent(line.message.content);
    if (!content) continue;
    const role = line.message.role === "user" && !isToolResultLine(line.message.content) ? "user" : "assistant";
    turns.push({
      role,
      content,
      timestamp: canonicalTimestamp(line.timestamp)
    });
  }
  return turns;
}

// src/chunker.ts
var MIN_ASSISTANT_CONTENT_LENGTH = 30;
var WINDOW_SIZE = 3e3;
var WINDOW_OVERLAP = 200;
var USER_WINDOW_SIZE = 25e4;
function windowText(text, size = WINDOW_SIZE, overlap = WINDOW_OVERLAP) {
  if (text.length <= size) return [text];
  const step = size - overlap;
  const windows = [];
  for (let start = 0; start < text.length; start += step) {
    windows.push(text.slice(start, start + size));
    if (start + size >= text.length) break;
  }
  return windows;
}
function chunkTurns(turns, startIndex = 0) {
  const chunks = [];
  let chunkIndex = startIndex;
  let pendingUser = null;
  let assistantParts = [];
  let assistantTimestamp = "";
  function flush() {
    if (pendingUser === null) return;
    const assistant = assistantParts.join("\n");
    if (assistant.trim().length >= MIN_ASSISTANT_CONTENT_LENGTH) {
      for (const userWindow of windowText(redactSecrets(pendingUser), USER_WINDOW_SIZE)) {
        for (const window2 of windowText(redactSecrets(assistant))) {
          chunks.push({
            turn_index: chunkIndex,
            user_content: userWindow,
            assistant_content: window2,
            timestamp: assistantTimestamp
          });
          chunkIndex++;
        }
      }
    }
    assistantParts = [];
    assistantTimestamp = "";
  }
  for (const turn of turns) {
    if (turn.role === "user") {
      flush();
      pendingUser = turn.content;
    } else if (pendingUser !== null) {
      assistantParts.push(turn.content);
      assistantTimestamp = turn.timestamp;
    }
  }
  flush();
  return chunks;
}

// src/ingest-client.ts
var REQUEST_TIMEOUT_MS = 12e4;
function chunkBytes(c) {
  return Buffer.byteLength(JSON.stringify(c));
}
function buildBatches(chunks) {
  const batches = [];
  let current = [];
  let size = 0;
  for (const c of chunks) {
    const cost = chunkBytes(c);
    if (current.length > 0 && size + cost > INGEST_MAX_BATCH_BYTES) {
      batches.push(current);
      current = [];
      size = 0;
    }
    current.push(c);
    size += cost;
  }
  if (current.length > 0) batches.push(current);
  return batches;
}
async function postBatch(engineUrl, accessToken, meta3, chunks, deps) {
  const url2 = `${engineUrl.replace(/\/+$/, "")}/ingest`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), deps.timeoutMs ?? REQUEST_TIMEOUT_MS);
  let res;
  try {
    res = await deps.fetch(url2, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({ ...meta3, chunks }),
      signal: controller.signal
    });
  } catch (err) {
    return { kind: "outage", message: err.message };
  } finally {
    clearTimeout(timer);
  }
  if (res.ok) {
    const body = await res.json();
    return { kind: "ok", synced: body.synced, minVersion: body.min_version, reason: body.reason };
  }
  if (res.status === 401) return { kind: "unauthorized" };
  if (res.status === 403) return { kind: "no_tenant" };
  if (res.status === 421) {
    const region = await res.json().then((b) => {
      const r = b.region;
      return typeof r === "string" ? r : null;
    }).catch(() => null);
    return { kind: "misdirected", region };
  }
  if (res.status === 413) {
    return { kind: "outage", message: "ingest body too large (413); engine bodyLimit may be below the client batch budget" };
  }
  if (res.status >= 500) return { kind: "outage", message: `engine error (${res.status})` };
  return { kind: "error", status: res.status, message: `ingest failed (${res.status})` };
}
async function postIngest(engineUrl, accessToken, meta3, chunks, deps = { fetch: globalThis.fetch }) {
  let synced = 0;
  let minVersion;
  let reason;
  for (const batch of buildBatches(chunks)) {
    const outcome = await postBatch(engineUrl, accessToken, meta3, batch, deps);
    if (outcome.kind !== "ok") return outcome;
    synced += outcome.synced;
    minVersion = outcome.minVersion ?? minVersion;
    reason = outcome.reason ?? reason;
  }
  return { kind: "ok", synced, minVersion, reason };
}

// src/session-sync.ts
var defaultSleep = (ms) => new Promise((r) => setTimeout(r, ms));
function isSessionOver(r) {
  return r.kind === "rejected" && r.message === "invalid_grant";
}
async function refreshUnderLock(auth, used, deps) {
  const lock = await acquireRefreshLock({
    now: deps.now,
    sleep: deps.sleep ?? defaultSleep,
    waitMs: deps.refreshLockWaitMs
  });
  try {
    const current = await readCredentials() ?? used;
    if (current.refresh_token !== used.refresh_token) {
      return { kind: "ok", credentials: current };
    }
    if (!lock) {
      return { kind: "outage", message: "refresh lock busy" };
    }
    const refreshed = await refresh(auth, current.refresh_token, { fetch: deps.fetch, now: deps.now });
    if (refreshed.kind === "ok") await writeCredentials(refreshed.credentials);
    if (isSessionOver(refreshed)) await markRefreshRejected(current.refresh_token, deps.now());
    return refreshed;
  } finally {
    await lock?.release();
  }
}
async function getWatermark(path) {
  try {
    const raw = await readFile8(path, "utf-8");
    const parts = raw.trim().split(":");
    return { line: parseInt(parts[0] ?? "", 10) || 0, nextTurnIndex: parseInt(parts[1] ?? "", 10) || 0 };
  } catch {
    return { line: 0, nextTurnIndex: 0 };
  }
}
async function readLines(path) {
  try {
    return { kind: "read", lines: (await readFile8(path, "utf-8")).split("\n") };
  } catch (err) {
    return err.code === "ENOENT" ? { kind: "absent" } : { kind: "unreadable" };
  }
}
function weight(lines2) {
  let total = 0;
  for (const l of lines2) total += l.trim().length;
  return total;
}
function withAnsweredPrompt(delta, before) {
  const opens = filterConversationTurns(parseJSONL(delta.join("\n")))[0];
  if (opens?.role !== "assistant") return delta;
  for (let i = before.length - 1; i >= 0; i--) {
    const line = before[i];
    if (filterConversationTurns(parseJSONL(line))[0]?.role === "user") return [line, ...delta];
  }
  return delta;
}
function redactLine(line) {
  let clean;
  try {
    clean = JSON.stringify(JSON.parse(line, (_, value) => typeof value === "string" ? redactSecrets(value) : value));
  } catch {
    return redactSecrets(line);
  }
  const whole = redactSecrets(clean);
  try {
    JSON.parse(whole);
    return whole;
  } catch {
    return clean;
  }
}
async function syncSession(params) {
  const { sessionPath, repoUrl: repoUrl2, hostname: hostname5, engineUrl, auth, deps } = params;
  let credentials = params.credentials;
  const sessionId = basename(sessionPath, ".jsonl");
  const cursor = cursorPath(sessionPath);
  const pending = pendingPath(sessionPath);
  const { line: watermark, nextTurnIndex } = await getWatermark(cursor);
  const source = await readLines(sessionPath);
  const buffer = await readLines(pending);
  if (buffer.kind === "unreadable") {
    return {
      result: { kind: "outage", message: "session buffer could not be read" },
      credentials
    };
  }
  const sourceAbsent = source.kind === "absent";
  const sourceLines = source.kind === "read" ? source.lines : [];
  const sourceLen = sourceLines.length;
  const sourceDelta = watermark < sourceLen ? sourceLines.slice(watermark) : [];
  const pendingLines = buffer.kind === "read" ? buffer.lines : null;
  const promptFile = promptPath(sessionPath);
  const dropBuffer = async () => {
    await rm8(pending, { force: true });
    await rm8(promptFile, { force: true });
  };
  const settleCursor = async (turnIndex) => {
    if (source.kind === "unreadable") return;
    if (source.kind === "absent") await rm8(cursor, { force: true });
    else await writeFile8(cursor, `${sourceLen}:${turnIndex}`);
  };
  const delta = pendingLines && weight(sourceDelta) < weight(pendingLines) ? pendingLines : sourceDelta;
  if (weight(delta) === 0) {
    if (pendingLines) await dropBuffer();
    if (source.kind === "absent" || sourceLen !== watermark) await settleCursor(nextTurnIndex);
    return { result: { kind: "nothing" }, credentials };
  }
  const saved = await readLines(promptFile);
  const before = sourceLen >= watermark ? sourceLines.slice(0, watermark) : saved.kind === "read" ? saved.lines : [];
  const lines2 = withAnsweredPrompt(delta, before);
  const turns = filterConversationTurns(parseJSONL(lines2.join("\n")));
  const chunks = chunkTurns(turns, nextTurnIndex);
  if (chunks.length === 0) {
    if (sourceAbsent) return { result: { kind: "unchunkable" }, credentials };
    if (pendingLines) await dropBuffer();
    await settleCursor(nextTurnIndex);
    return { result: { kind: "nothing" }, credentials };
  }
  await writeFile8(pending, delta.map(redactLine).join("\n"));
  if (lines2 !== delta) await writeFile8(promptFile, redactLine(lines2[0]));
  else await rm8(promptFile, { force: true });
  const meta3 = { repo_url: repoUrl2, hostname: hostname5, session_id: sessionId };
  const send = (accessToken) => postIngest(engineUrl, accessToken, meta3, chunks, { fetch: deps.fetch, timeoutMs: deps.timeoutMs });
  let outcome = await send(credentials.access_token);
  if (outcome.kind === "unauthorized") {
    const refreshed = await refreshUnderLock(auth, credentials, deps);
    if (refreshed.kind === "outage") {
      return { result: { kind: "outage", message: refreshed.message }, credentials };
    }
    if (refreshed.kind === "rejected") {
      return {
        result: { kind: "needs_login", definitive: isSessionOver(refreshed), message: refreshed.message },
        credentials
      };
    }
    credentials = refreshed.credentials;
    outcome = await send(credentials.access_token);
  }
  switch (outcome.kind) {
    case "ok":
      if (outcome.reason) {
        return { result: { kind: "capped", reason: outcome.reason }, credentials };
      }
      await dropBuffer();
      await settleCursor(nextTurnIndex + chunks.length);
      return {
        result: { kind: "synced", synced: outcome.synced, minVersion: outcome.minVersion },
        credentials
      };
    case "no_tenant":
      return { result: { kind: "no_tenant" }, credentials };
    case "misdirected":
      return { result: { kind: "misdirected", region: outcome.region }, credentials };
    case "unauthorized":
      return { result: { kind: "outage", message: "still unauthorized after refresh" }, credentials };
    case "outage":
    case "error":
      return { result: { kind: "outage", message: outcome.message }, credentials };
  }
}

// src/commands/update.ts
async function effectiveChannel({ ask = true } = {}) {
  const configured = await updateChannelSetting();
  if (configured !== "qa") return { channel: configured, refusedQa: false };
  const internal = ask ? await tenantInternalKnown() : await tenantInternalLearned();
  if (internal === void 0) return { channel: null, refusedQa: false };
  if (!internal) return { channel: "stable", refusedQa: true };
  return { channel: "qa", refusedQa: false };
}
async function relearnTenantInternal() {
  const creds = await readCredentials();
  if (creds === null || creds.refresh_rejected_at !== void 0) return void 0;
  const config2 = await loadConfig();
  let token = creds.access_token;
  if (creds.expires_at - Date.now() < 6e4) {
    const r = await refreshUnderLock({ issuerUrl: config2.issuer_url, clientId: config2.client_id }, creds, {
      fetch: globalThis.fetch,
      now: Date.now
    });
    if (r.kind !== "ok") return void 0;
    token = r.credentials.access_token;
  }
  const placement = await fetchPlacement(config2.control_url, token);
  if (!placement) return void 0;
  await saveTenantInternal(placement.internal);
  return placement.internal;
}
async function tenantInternalKnown() {
  const learned = await tenantInternalLearned();
  if (learned !== void 0) return learned;
  return relearnTenantInternal().catch(() => void 0);
}
var UPDATE_RUNNING = "Another Granthia update is already running on this machine.";
var WAITING_FOR_SIGN_IN = "Sign in first: the qa channel is followed once Granthia confirms your organisation may use it.";
async function runUpdates(channel) {
  const client = await updateClient({ channel });
  const clientResult = (await readUpdateState()).lastResult;
  const node2 = await updateNode();
  if (client.status === "failed" || client.status === "up-to-date" || client.status === "updated") {
    const state = await readUpdateState();
    if (client.status === "failed") {
      state.lastResult = { at: clientResult?.at ?? Date.now(), ok: false, message: client.reason };
      if (/expired/i.test(client.reason)) state.pausedSince ??= state.lastResult.at;
    } else {
      delete state.pausedSince;
    }
    await writeUpdateState(state);
  }
  return { client, node: node2 };
}
async function updateCommand(args) {
  if (args.includes("--background")) {
    const { channel: channel2 } = await effectiveChannel().catch(() => ({ channel: null }));
    if (channel2 !== null) await runUpdates(channel2).catch(() => {
    });
    else await updateNode().catch(() => {
    });
    return;
  }
  if (!await readPointer()) {
    console.log("No Granthia install to update in ~/.granthiaai. Run the Granthia installer first.");
    process.exitCode = 1;
    return;
  }
  if (args.includes("--rollback-node")) {
    const res2 = await rollbackNode(Date.now());
    if (res2.ok) {
      console.log(`Switched Node back to v${res2.to}. v${res2.from} will not be installed again on this machine.`);
    } else {
      console.log(res2.busy ? UPDATE_RUNNING : "No previous Node runtime to switch back to.");
      process.exitCode = 1;
    }
    return;
  }
  let { channel } = await effectiveChannel();
  const asked = args.indexOf("--channel");
  if (asked !== -1 && clientUpdatesLive()) {
    const wanted = UPDATE_CHANNELS.find((c) => c === args[asked + 1]);
    if (!wanted) {
      console.log(`Unknown channel "${args[asked + 1] ?? ""}". Choose stable or beta.`);
      process.exitCode = 1;
      return;
    }
    const internal = wanted === "qa" ? await tenantInternalKnown() : void 0;
    if (wanted === "qa" && internal === void 0) {
      console.log(WAITING_FOR_SIGN_IN);
      return;
    }
    if (wanted === "qa" && !internal) {
      console.log(`The qa channel is only for Granthia's own team. Still following ${channel ?? "stable"}.`);
      process.exitCode = 1;
      return;
    }
    await saveUpdateChannel(wanted);
    channel = wanted;
    console.log(`Following the ${channel} channel.`);
  }
  if (channel === null) {
    console.log(WAITING_FOR_SIGN_IN);
    printNodeResult(await updateNode());
    return;
  }
  const { client, node: res } = await runUpdates(channel);
  const pointer = await readPointer();
  switch (client.status) {
    case "busy":
      console.log(UPDATE_RUNNING);
      process.exitCode = 1;
      return;
    case "up-to-date":
      console.log(`Granthia is up to date (${client.version}).`);
      break;
    case "updated":
      console.log(
        `Updated Granthia to ${client.version}. New commands use it; commands already running finish on ${client.previous}.`
      );
      break;
    case "failed":
      console.log(`Granthia update failed: ${client.reason}. Still running ${pointer?.client ?? "the current version"}.`);
      process.exitCode = 1;
      break;
    case "disabled":
      break;
  }
  printNodeResult(res);
}
function printNodeResult(res) {
  switch (res.status) {
    case "up-to-date":
      console.log(`Node is up to date (v${res.version}).`);
      return;
    case "updated":
      console.log(
        `Updated Node to v${res.version}. New commands use it; commands already running finish on v${res.previous}.`
      );
      return;
    case "failed":
      console.log(`Node update failed: ${res.reason}. Still running v${res.version}.`);
      process.exitCode = 1;
      return;
    case "busy":
      console.log(UPDATE_RUNNING);
      process.exitCode = 1;
      return;
  }
}
var USER_COMMANDS = /* @__PURE__ */ new Set(["login", "logout", "status", "sync", "purge", "rules", void 0]);
async function maybeStartBackgroundUpdate(command, overrides = {}) {
  const d = {
    scriptPath: process.argv[1],
    env: process.env,
    now: Date.now,
    spawn: nodeSpawn,
    ...overrides
  };
  try {
    if (!USER_COMMANDS.has(command) || !isSharedInstallScript(d.scriptPath)) return;
    const due = shouldCheckInBackground(await readUpdateState(), d.now(), {
      env: d.env,
      autoUpdateConfig: await autoUpdateSetting()
    });
    if (!due) return;
    d.spawn(process.execPath, [d.scriptPath, "update", "--background"], {
      detached: true,
      stdio: "ignore",
      windowsHide: true
    }).unref();
  } catch {
  }
}
async function updateStatusLines(opts) {
  const lines2 = [`  node:      ${opts.nodeVersion}`];
  if (clientUpdatesLive()) {
    const { channel, refusedQa } = await effectiveChannel({ ask: false });
    if (channel === null) lines2.push("  channel:   qa (waiting for sign-in)");
    else lines2.push(`  channel:   ${channel}${refusedQa ? " (qa is only for Granthia's own team)" : ""}`);
  }
  const off = opts.env.GRANTHIAAI_NO_AUTO_UPDATE === "1" || await autoUpdateSetting() === false;
  const state = await readUpdateState();
  if (off) {
    lines2.push("  updates:   automatic updates are off");
  } else if (state.pausedSince !== void 0) {
    const since = new Date(state.pausedSince).toISOString().replace("T", " ").slice(0, 16);
    lines2.push(`  updates:   paused since ${since}Z - the update service's signatures have expired`);
  } else if (!state.lastResult) {
    lines2.push("  updates:   not checked yet");
  } else {
    const stamp2 = new Date(state.lastResult.at).toISOString().replace("T", " ").slice(0, 16);
    const outcome = state.lastResult.ok ? "ok" : `failed: ${state.lastResult.message}`;
    lines2.push(`  updates:   last checked ${stamp2}Z - ${outcome}`);
  }
  return lines2;
}

// src/pending-backlog.ts
import { readdir as readdir4, stat as stat3 } from "fs/promises";
import { join as join8 } from "path";

// src/give-up.ts
import { mkdir as mkdir9, readFile as readFile9, rm as rm9, writeFile as writeFile9 } from "fs/promises";
var GIVE_UP_AFTER_MS = 14 * 24 * 60 * 60 * 1e3;
async function readAttempts(sessionPath) {
  try {
    const raw = JSON.parse(await readFile9(attemptsPath(sessionPath), "utf-8"));
    if (typeof raw.attempts !== "number") return null;
    return {
      attempts: raw.attempts,
      firstFailedAt: typeof raw.firstFailedAt === "number" ? raw.firstFailedAt : 0,
      givenUpAt: typeof raw.givenUpAt === "number" ? raw.givenUpAt : null
    };
  } catch {
    return null;
  }
}
async function write(sessionPath, state) {
  await writeFile9(attemptsPath(sessionPath), JSON.stringify(state), "utf-8");
}
async function recordFailedAttempt(sessionPath, now, lastSuccessAt) {
  const stored = await readAttempts(sessionPath);
  const revived = stored?.givenUpAt != null && lastSuccessAt !== null && stored.givenUpAt <= lastSuccessAt;
  const prev = revived ? null : stored;
  const firstFailedAt = prev?.firstFailedAt ?? now;
  const expired = now - firstFailedAt >= GIVE_UP_AFTER_MS;
  const justGaveUp = prev?.givenUpAt == null && expired;
  await write(sessionPath, {
    attempts: (prev?.attempts ?? 0) + 1,
    // diagnostics only; it does not drive give-up
    firstFailedAt,
    // Keep the give-up moment for the CURRENT episode once set: it is compared against the
    // last success, so refreshing it on every later attempt would keep moving it past that
    // success and the buffer would never come back.
    givenUpAt: prev?.givenUpAt ?? (expired ? now : null)
  });
  return justGaveUp;
}
async function giveUpNow(sessionPath, now) {
  const prev = await readAttempts(sessionPath);
  await write(sessionPath, {
    attempts: prev?.attempts ?? 0,
    firstFailedAt: prev?.firstFailedAt ?? now,
    givenUpAt: prev?.givenUpAt ?? now
  });
}
async function clearAttempts(sessionPath) {
  await rm9(attemptsPath(sessionPath), { force: true });
}
async function recordSuccess(now) {
  await mkdir9(granthiaaiDir(), { recursive: true });
  await writeFile9(lastSuccessPath(), JSON.stringify({ at: now }), "utf-8");
}
async function readLastSuccess() {
  try {
    const raw = JSON.parse(await readFile9(lastSuccessPath(), "utf-8"));
    return typeof raw.at === "number" ? raw.at : null;
  } catch {
    return null;
  }
}
function isGivenUp(state, lastSuccessAt) {
  if (state?.givenUpAt == null) return false;
  if (lastSuccessAt === null) return true;
  return state.givenUpAt > lastSuccessAt;
}

// src/pending-backlog.ts
async function pendingBacklog(excluded) {
  const empty = () => ({
    awaiting: { sessions: 0, bytes: 0 },
    givenUp: { sessions: 0, bytes: 0 }
  });
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir4(root);
  } catch {
    return empty();
  }
  const skip = new Set(excluded);
  const lastSuccessAt = await readLastSuccess();
  const out = empty();
  for (const dir of dirs) {
    let files;
    try {
      files = await readdir4(join8(root, dir));
    } catch {
      continue;
    }
    const projectExcluded = skip.has(dir);
    for (const f of files) {
      if (!f.endsWith(PENDING_SUFFIX)) continue;
      const full = join8(root, dir, f);
      try {
        const size = (await stat3(full)).size;
        const sessionPath = full.slice(0, -PENDING_SUFFIX.length);
        const aside = projectExcluded || isGivenUp(await readAttempts(sessionPath), lastSuccessAt);
        const bucket = aside ? out.givenUp : out.awaiting;
        bucket.sessions++;
        bucket.bytes += size;
      } catch {
      }
    }
  }
  return out;
}
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  if (value >= 1023.95 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(1)} ${units[unit]}`;
}

// src/log.ts
import { appendFile, mkdir as mkdir10, rename as rename7, rm as rm10, stat as stat4 } from "fs/promises";
var NOT_LOGGED_IN_LOG = "Not logged in. Run `/granthiaai-client:login` in Claude Code to authorize background sync.";
var SESSION_EXPIRED_LOG = "Session expired. Run `/granthiaai-client:login` in Claude Code again to resume background sync.";
var BEARER2 = /\b[Bb]earer\s+[A-Za-z0-9._-]+/g;
async function fileSize(path) {
  try {
    return (await stat4(path)).size;
  } catch {
    return 0;
  }
}
async function safeRename(from, to) {
  try {
    await rename7(from, to);
  } catch {
  }
}
async function maintainLog(cfg, now = Date.now()) {
  try {
    await maintain(cfg, now);
  } catch {
  }
}
async function maintain(cfg, now) {
  await mkdir10(granthiaaiDir(), { recursive: true });
  const base = syncLogPath();
  if (await fileSize(base) > cfg.max_bytes) {
    await rm10(`${base}.${cfg.max_rotations}`, { force: true });
    for (let i = cfg.max_rotations - 1; i >= 1; i--) {
      await safeRename(`${base}.${i}`, `${base}.${i + 1}`);
    }
    await safeRename(base, `${base}.1`);
  }
  const cutoff = now - cfg.retention_days * 24 * 60 * 60 * 1e3;
  for (let i = 1; i <= cfg.max_rotations; i++) {
    const p = `${base}.${i}`;
    try {
      if ((await stat4(p)).mtimeMs < cutoff) await rm10(p, { force: true });
    } catch {
    }
  }
}
async function appendLog(line, now = /* @__PURE__ */ new Date()) {
  try {
    await mkdir10(granthiaaiDir(), { recursive: true });
    const safe = line.replace(BEARER2, "Bearer [REDACTED]");
    const stamped = `${now.toISOString()} ${safe}`;
    await appendFile(syncLogPath(), stamped.endsWith("\n") ? stamped : `${stamped}
`);
  } catch {
  }
}
function logLineTimestamp(line) {
  const match = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z) /.exec(line);
  if (!match?.[1]) return null;
  const when = new Date(match[1]);
  return Number.isNaN(when.getTime()) ? null : when;
}

// src/commands/status.ts
function accountFromToken(accessToken) {
  try {
    const payload = accessToken.split(".")[1];
    if (!payload) return null;
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    if (typeof claims.email === "string" && claims.email !== "") return claims.email;
    if (typeof claims.sub === "string" && claims.sub !== "") return claims.sub;
    return null;
  } catch {
    return null;
  }
}
function humanAge(then, now) {
  const seconds = Math.max(0, Math.round((now - then.getTime()) / 1e3));
  const units = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [Number.POSITIVE_INFINITY, "day"]
  ];
  let value = seconds;
  for (const [size, name] of units) {
    if (value < size) return value === 1 ? `1 ${name} ago` : `${value} ${name}s ago`;
    value = Math.floor(value / size);
  }
  return "a long time ago";
}
async function lastLogLine() {
  try {
    const lines2 = (await readFile10(syncLogPath(), "utf-8")).split("\n").filter((l) => l.trim());
    return lines2.length ? lines2[lines2.length - 1].trim() : null;
  } catch {
    return null;
  }
}
async function gatherStatus(now = Date.now()) {
  const config2 = await loadConfig();
  const creds = await readCredentials();
  const unknown2 = creds === null && config2.control_url.replace(/\/+$/, "") !== DEFAULT_CONTROL_URL;
  const known = (url2, fallback) => unknown2 && url2 === fallback ? "(set when you sign in)" : url2;
  return {
    loggedIn: creds !== null,
    accessTokenExpired: creds !== null && creds.expires_at <= now,
    sessionExpired: creds?.refresh_rejected_at !== void 0,
    account: creds ? accountFromToken(creds.access_token) : null,
    engineUrl: known(config2.engine_url, DEFAULT_ENGINE_URL),
    issuerUrl: known(config2.issuer_url, DEFAULT_ISSUER_URL),
    version: CLIENT_VERSION,
    lastSync: await lastLogLine(),
    // Same exclusion list the scan honours, so the count only covers work that will
    // actually be delivered.
    pending: await pendingBacklog(config2.excluded_projects)
  };
}
function pendingLine(p) {
  const parts = [];
  if (p.awaiting.sessions > 0) {
    const noun = p.awaiting.sessions === 1 ? "conversation" : "conversations";
    parts.push(`${p.awaiting.sessions} ${noun} awaiting delivery (${formatBytes(p.awaiting.bytes)})`);
  }
  if (p.givenUp.sessions > 0) {
    parts.push(`${p.givenUp.sessions} set aside (${formatBytes(p.givenUp.bytes)})`);
  }
  return parts.length ? parts.join(", ") : "none";
}
function lastSyncLine(lastSync, signedIn, now = Date.now()) {
  if (lastSync === null) return "(no sync log yet)";
  const when = logLineTimestamp(lastSync);
  const message = when === null ? lastSync : lastSync.slice(when.toISOString().length + 1);
  const superseded = signedIn && (message === NOT_LOGGED_IN_LOG || message === SESSION_EXPIRED_LOG);
  const tail = superseded ? " (superseded by the current sign-in)" : "";
  if (when === null) return `${lastSync}${tail}`;
  const stamp2 = when.toISOString().replace("T", " ").slice(0, 16);
  return `${stamp2}Z (${humanAge(when, now)}) - ${message}${tail}`;
}
function loginLine(s) {
  if (!s.loggedIn) return "no - run `granthiaai login`";
  if (s.sessionExpired) return "no - session expired, run `granthiaai login`";
  return s.accessTokenExpired ? "yes (access token expired; will refresh)" : "yes";
}
async function statusCommand() {
  const s = await gatherStatus();
  console.log(`Granthia CLI ${s.version}`);
  console.log(`  logged in: ${loginLine(s)}`);
  if (s.loggedIn) {
    console.log(`  account:   ${s.account ?? "(unknown - could not read the stored token)"}`);
  }
  console.log(`  engine:    ${s.engineUrl || "(not configured)"}`);
  console.log(`  issuer:    ${s.issuerUrl || "(not configured)"}`);
  console.log(`  last sync: ${lastSyncLine(s.lastSync, s.loggedIn && !s.sessionExpired)}`);
  console.log(`  pending:   ${pendingLine(s.pending)}`);
  if (isSharedInstallScript(process.argv[1])) {
    for (const line of await updateStatusLines({ env: process.env, nodeVersion: process.version })) console.log(line);
  }
  if (s.loggedIn) {
    console.log("  note:      searches use this account from the next Claude Code start");
  }
}

// src/commands/purge.ts
import { readdir as readdir5, rm as rm11, stat as stat5 } from "fs/promises";
import { join as join9 } from "path";
async function exists2(path) {
  try {
    await stat5(path);
    return true;
  } catch {
    return false;
  }
}
async function purgeCommand() {
  const config2 = await loadConfig();
  const skip = new Set(config2.excluded_projects);
  const lastSuccessAt = await readLastSuccess();
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir5(root);
  } catch {
    console.log("Nothing to purge: no conversations have been captured on this machine yet.");
    return;
  }
  let removed = 0;
  let bytes = 0;
  for (const dir of dirs) {
    let files;
    try {
      files = await readdir5(join9(root, dir));
    } catch {
      continue;
    }
    const projectExcluded = skip.has(dir);
    for (const f of files) {
      if (!f.endsWith(PENDING_SUFFIX)) continue;
      const sessionPath = join9(root, dir, f).slice(0, -PENDING_SUFFIX.length);
      const aside = projectExcluded || isGivenUp(await readAttempts(sessionPath), lastSuccessAt);
      if (!aside) continue;
      const lock = await acquireLock(sessionPath);
      if (!lock) continue;
      try {
        bytes += (await stat5(pendingPath(sessionPath))).size;
        await rm11(pendingPath(sessionPath), { force: true });
        await rm11(promptPath(sessionPath), { force: true });
        await rm11(attemptsPath(sessionPath), { force: true });
        if (!await exists2(sessionPath)) await rm11(cursorPath(sessionPath), { force: true });
        removed++;
      } catch {
      } finally {
        await lock.release();
      }
    }
  }
  if (removed === 0) {
    console.log("Nothing to purge: no conversations have been set aside.");
    return;
  }
  const noun = removed === 1 ? "conversation" : "conversations";
  console.log(`Purged ${removed} set-aside ${noun} (${formatBytes(bytes)}).`);
  console.log("Conversations still awaiting delivery were left alone.");
}

// src/session-notice.ts
import { readdir as readdir6, readFile as readFile12 } from "fs/promises";
import { join as join11 } from "path";

// src/migrate.ts
import { execFile as execFile5 } from "child_process";
import { access as access3, appendFile as appendFile2, chmod as chmod3, copyFile as copyFile3, mkdir as mkdir11, readFile as readFile11, rename as rename8, rm as rm12, unlink, writeFile as writeFile10 } from "fs/promises";
import { homedir as homedir4 } from "os";
import { basename as basename2, dirname as dirname3, join as join10 } from "path";
import { fileURLToPath as fileURLToPath2 } from "url";
import { promisify as promisify5 } from "util";
var execFileP3 = promisify5(execFile5);
var NOTICE_MIGRATED = "Granthia now also works outside Claude Code: open a new terminal to use the granthiaai command.";
var WINDOWS_ADD_PATH = [
  "$ErrorActionPreference = 'Stop'",
  "$bin = $env:GRANTHIAAI_BIN",
  '$envKey = Get-Item -LiteralPath "HKCU:\\Environment"',
  '$userPath = [string]$envKey.GetValue("Path", "", [Microsoft.Win32.RegistryValueOptions]::DoNotExpandEnvironmentNames)',
  "$present = @($userPath.Split(';') | Where-Object { $_.TrimEnd('\\') -ieq $bin.TrimEnd('\\') }).Count -gt 0",
  "if (-not $present) {",
  "  $newPath = if ($userPath.Trim(';')) { $userPath.TrimEnd(';') + ';' + $bin } else { $bin }",
  '  Set-ItemProperty -LiteralPath "HKCU:\\Environment" -Name "Path" -Value $newPath -Type ExpandString',
  '  [Environment]::SetEnvironmentVariable("GRANTHIAAI_PATH_REFRESH", "1", "User")',
  '  [Environment]::SetEnvironmentVariable("GRANTHIAAI_PATH_REFRESH", $null, "User")',
  "}"
].join("\n");
function defaults3() {
  return {
    live: pluginHandoffLive(),
    bundledDir: dirname3(fileURLToPath2(import.meta.url)),
    clientVersion: CLIENT_VERSION,
    platform: process.platform,
    shell: process.env.SHELL,
    run: async (file2, args) => (await execFileP3(file2, args, { timeout: 3e4 })).stdout,
    addToWindowsPath: async (bin) => {
      await execFileP3("powershell", ["-NoProfile", "-Command", WINDOWS_ADD_PATH], {
        env: { ...process.env, GRANTHIAAI_BIN: bin },
        timeout: 3e4
      });
      return true;
    }
  };
}
var exists3 = (path) => access3(path).then(() => true, () => false);
var noticePath = () => join10(sharedRoot(), "migrated-notice");
async function place(staged, target) {
  await rm12(target, { recursive: true, force: true });
  await mkdir11(dirname3(target), { recursive: true });
  await rename8(staged, target);
  await markOk(target);
}
async function addToProfiles(home, shell, platform2) {
  const block = (line) => `
# >>> granthiaai >>>
${line}
# <<< granthiaai <<<
`;
  const add = async (file2, line) => {
    try {
      if ((await readFile11(file2, "utf-8")).split(/\r?\n/).includes("# >>> granthiaai >>>")) return;
    } catch {
    }
    try {
      await mkdir11(dirname3(file2), { recursive: true });
      await appendFile2(file2, block(line));
    } catch {
    }
  };
  const sh = 'export PATH="$HOME/.granthiaai/bin:$PATH"';
  const login2 = basename2(shell ?? "");
  const bashrc = join10(home, ".bashrc");
  const zshrc = join10(home, ".zshrc");
  const fish = join10(home, ".config", "fish", "config.fish");
  if (await exists3(bashrc) || login2 === "bash") await add(bashrc, sh);
  const bashProfile = join10(home, ".bash_profile");
  if (await exists3(bashProfile) || login2 === "bash" && platform2 === "darwin") await add(bashProfile, sh);
  if (await exists3(zshrc) || login2 === "zsh") await add(zshrc, sh);
  if (await exists3(fish) || login2 === "fish") await add(fish, 'set -gx PATH "$HOME/.granthiaai/bin" $PATH');
  if (!await exists3(bashrc) && !await exists3(zshrc) && !await exists3(fish)) await add(join10(home, ".profile"), sh);
}
async function writeLauncher(path, text) {
  const tmp = `${path}.tmp-${process.pid}`;
  await writeFile10(tmp, text);
  await chmod3(tmp, 493);
  await rename8(tmp, path);
}
async function migrateToSharedInstall(overrides = {}) {
  const d = { ...defaults3(), ...overrides };
  if (!d.live) return { status: "disabled" };
  try {
    if (await readPointer()) return { status: "present" };
  } catch {
  }
  const lock = await acquireUpdateLock(Date.now());
  if (!lock) return { status: "busy" };
  const runtimeStaging = runtimePath(`.staging-${process.pid}`);
  const clientStaging = clientPath(`.staging-${process.pid}`);
  try {
    if (await readPointer()) return { status: "present" };
    const plugin = pluginRuntimeDir();
    const reported2 = (await d.run(join10(plugin, RUNTIME_INTERPRETER), ["-v"]).catch(() => "")).trim();
    const version2 = /^v(\d+\.\d+\.\d+)$/.exec(reported2)?.[1];
    if (!version2) throw new Error("the plugin's Node runtime is not installed yet");
    const runtime = `node-v${version2}`;
    const runtimeDir2 = runtimePath(runtime);
    if (!await exists3(join10(runtimeDir2, ".ok"))) {
      await rm12(runtimeStaging, { recursive: true, force: true });
      await copyTree(plugin, runtimeStaging);
      await place(runtimeStaging, runtimeDir2);
    }
    const clientDir = clientPath(d.clientVersion);
    if (!await exists3(join10(clientDir, ".ok"))) {
      await rm12(clientStaging, { recursive: true, force: true });
      await mkdir11(clientStaging, { recursive: true });
      for (const file2 of CLIENT_FILES) {
        await copyFile3(join10(d.bundledDir, file2), join10(clientStaging, file2)).catch(() => {
          throw new Error(`the plugin's bundled client has no ${file2}`);
        });
      }
      const script = join10(clientStaging, "granthiaai.js");
      const ran = (await d.run(join10(runtimeDir2, RUNTIME_INTERPRETER), [script, "--version"]).catch(() => "")).trim();
      if (ran !== d.clientVersion) throw new Error(`the bundled client did not run (reported "${ran}")`);
      await place(clientStaging, clientDir);
    }
    const bin = join10(sharedRoot(), "bin");
    await mkdir11(bin, { recursive: true });
    await writeLauncher(join10(bin, "granthiaai"), LAUNCHER_SH);
    if (d.platform === "win32") {
      await writeLauncher(join10(bin, "granthiaai.cmd"), `${LAUNCHER_CMD_LINES.join("\r\n")}\r
`);
      await d.addToWindowsPath(bin).catch(() => false);
    } else {
      await addToProfiles(homedir4(), d.shell, d.platform);
    }
    await writePointer({ runtime, client: d.clientVersion });
    await writeFile10(noticePath(), "");
    return { status: "migrated" };
  } catch (err) {
    return { status: "failed", reason: err instanceof Error ? err.message : String(err) };
  } finally {
    await rm12(runtimeStaging, { recursive: true, force: true }).catch(() => {
    });
    await rm12(clientStaging, { recursive: true, force: true }).catch(() => {
    });
    await lock.release();
  }
}
async function takeMigrationNotice() {
  try {
    await unlink(noticePath());
    return NOTICE_MIGRATED;
  } catch {
    return null;
  }
}

// src/session-notice.ts
var NOTICE_SIGNED_OUT = "Granthia is signed out on this machine, so your Claude Code conversations are not being captured.";
var NOTICE_EXPIRED = "Your Granthia sign-in on this machine has expired, so your Claude Code conversations are not being captured.";
var NOTICE_ACTION = "Run /granthiaai-client:login to resume capture.";
var COUNT_BUDGET_MS = 1500;
function refreshExpiryMs(refreshToken) {
  try {
    const payload = refreshToken.split(".")[1];
    if (!payload) return null;
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    return typeof claims.exp === "number" && claims.exp > 0 ? claims.exp * 1e3 : null;
  } catch {
    return null;
  }
}
function signInState(creds, now) {
  if (!creds) return "signed-out";
  if (creds.refresh_rejected_at !== void 0) return "expired";
  const expiry = refreshExpiryMs(creds.refresh_token);
  return expiry !== null && expiry <= now ? "expired" : "signed-in";
}
async function hasUnsentTurn(path, uploaded) {
  let lines2;
  try {
    lines2 = (await readFile12(path, "utf-8")).split("\n");
  } catch {
    return false;
  }
  for (const line of lines2.slice(uploaded)) {
    const entries = parseJSONL(line);
    if (entries.length > 0 && filterConversationTurns(entries).length > 0) return true;
  }
  return false;
}
async function uploadedLines(sessionPath) {
  try {
    return parseInt((await readFile12(cursorPath(sessionPath), "utf-8")).split(":")[0] ?? "", 10) || 0;
  } catch {
    return 0;
  }
}
async function countWaiting(excluded, deadline) {
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir6(root);
  } catch {
    return 0;
  }
  const skip = new Set(excluded);
  let waiting = 0;
  for (const dir of dirs) {
    if (skip.has(dir)) continue;
    if (Date.now() >= deadline) return null;
    let files;
    try {
      files = await readdir6(join11(root, dir));
    } catch {
      continue;
    }
    const buffered = /* @__PURE__ */ new Set();
    const transcripts = /* @__PURE__ */ new Set();
    for (const f of files) {
      if (f.endsWith(PENDING_SUFFIX)) buffered.add(f.slice(0, -PENDING_SUFFIX.length));
      else if (f.endsWith(".jsonl")) transcripts.add(f);
    }
    waiting += buffered.size;
    for (const f of transcripts) {
      if (buffered.has(f)) continue;
      if (Date.now() >= deadline) return null;
      const path = join11(root, dir, f);
      if (await hasUnsentTurn(path, await uploadedLines(path))) waiting++;
    }
  }
  return waiting;
}
async function excludedProjects() {
  try {
    return (await loadConfig()).excluded_projects;
  } catch {
    return [];
  }
}
function waitingSentence(n) {
  return n === 1 ? "1 conversation is waiting on this machine and will be lost if it is wiped before you sign in." : `${n} conversations are waiting on this machine and will be lost if it is wiped before you sign in.`;
}
async function buildSessionNotice(opts = {}) {
  const migrated = await takeMigrationNotice();
  const warning = await buildSignInWarning(opts);
  return [warning, migrated].filter(Boolean).join(" ") || null;
}
async function buildSignInWarning(opts) {
  const now = opts.now ?? Date.now();
  const state = signInState(await readCredentials(), now);
  if (state === "signed-in") return null;
  let waiting;
  try {
    waiting = await countWaiting(await excludedProjects(), Date.now() + (opts.budgetMs ?? COUNT_BUDGET_MS));
  } catch {
    waiting = null;
  }
  const parts = [state === "expired" ? NOTICE_EXPIRED : NOTICE_SIGNED_OUT];
  if (waiting) parts.push(waitingSentence(waiting));
  parts.push(NOTICE_ACTION);
  return parts.join(" ");
}
async function sessionNoticeCommand(opts = {}) {
  const write2 = opts.write ?? ((s) => void process.stdout.write(s));
  const build = opts.build ?? buildSessionNotice;
  let message;
  try {
    message = await build({ now: opts.now });
  } catch {
    return;
  }
  if (message) write2(`${JSON.stringify({ systemMessage: message })}
`);
}

// src/sync.ts
import { readdir as readdir7, readFile as readFile13 } from "fs/promises";
import { basename as basename3, dirname as dirname4, join as join12 } from "path";

// src/repo-identity.ts
import { execFileSync } from "child_process";
import { hostname as hostname3 } from "os";
var defaultReadRemote = (cwd) => {
  try {
    const out = execFileSync("git", ["-C", cwd, "config", "--get", "remote.origin.url"], {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"]
    });
    const trimmed = out.trim();
    return trimmed || null;
  } catch {
    return null;
  }
};
function resolveRepoUrl(input2, readRemote = defaultReadRemote) {
  if (!input2.cwd) return input2.projectDirName;
  const remote = readRemote(input2.cwd);
  if (remote) return canonicalizeRepoUrl(remote);
  return input2.cwd;
}
function getHostname() {
  return hostname3();
}

// src/sync.ts
function defaultDeps() {
  return { fetch: globalThis.fetch, now: () => Date.now() };
}
async function cwdFromSession(sessionPath) {
  try {
    const raw = await readFile13(sessionPath, "utf-8");
    for (const line of raw.split("\n")) {
      const t = line.trim();
      if (!t) continue;
      try {
        const obj = JSON.parse(t);
        if (typeof obj.cwd === "string" && obj.cwd) return obj.cwd;
      } catch {
      }
    }
  } catch {
  }
  return null;
}
async function fullScanTargets(excluded) {
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir7(root);
  } catch {
    return [];
  }
  const exclude = new Set(excluded);
  const targets = [];
  for (const dir of dirs) {
    if (exclude.has(dir)) continue;
    const projectDir = join12(root, dir);
    let files;
    try {
      files = await readdir7(projectDir);
    } catch {
      continue;
    }
    const sessions = /* @__PURE__ */ new Set();
    for (const f of files) {
      if (f.endsWith(".jsonl")) sessions.add(f);
      else if (f.endsWith(PENDING_SUFFIX)) sessions.add(f.slice(0, -PENDING_SUFFIX.length));
    }
    for (const f of sessions) {
      const sessionPath = join12(projectDir, f);
      const cwd = await cwdFromSession(sessionPath) ?? await cwdFromSession(pendingPath(sessionPath));
      targets.push({ sessionPath, cwd, projectDirName: dir });
    }
  }
  return targets;
}
async function runSync(payload, deps = defaultDeps()) {
  const config2 = await loadConfig();
  await maintainLog(config2.log, deps.now());
  const creds = await readCredentials();
  if (!creds) {
    await appendLog(NOT_LOGGED_IN_LOG);
    return;
  }
  if (!config2.engine_url || !config2.issuer_url) {
    await appendLog("engine_url / issuer_url are not configured in ~/.granthiaai/config.json.");
    return;
  }
  const targets = payload?.transcript_path ? [
    {
      sessionPath: payload.transcript_path,
      cwd: payload.cwd ?? null,
      projectDirName: basename3(dirname4(payload.transcript_path))
    }
  ] : await fullScanTargets(config2.excluded_projects);
  const sessionDeps = { fetch: deps.fetch, now: deps.now, timeoutMs: deps.timeoutMs };
  let credentials = creds;
  let minVersion;
  let sawRefusedRenewal = false;
  let sawSessionOver = false;
  let refusedRenewal;
  let sawNoTenant = false;
  let cappedReason;
  let engineUrl = config2.engine_url;
  const noteIfGivenUp = async (sessionPath, now) => {
    if (!await recordFailedAttempt(sessionPath, now, lastSuccessAt)) return;
    await appendLog(
      `[${basename3(sessionPath)}] set aside after failing for ${Math.round(GIVE_UP_AFTER_MS / 864e5)} days. The capture is KEPT and will be retried again as soon as any conversation syncs. Run \`granthiaai purge\` to delete it instead.`
    );
  };
  let reResolved = false;
  let lastSuccessAt = await readLastSuccess();
  const unprocessable = [];
  let firstFailure;
  let stoppedEarly = false;
  for (const t of targets) {
    let lock;
    try {
      lock = await acquireLock(t.sessionPath, deps.now());
    } catch {
      unprocessable.push(basename3(t.sessionPath));
      continue;
    }
    if (!lock) continue;
    try {
      if (isGivenUp(await readAttempts(t.sessionPath), lastSuccessAt)) continue;
      const repoUrl2 = resolveRepoUrl({ cwd: t.cwd, projectDirName: t.projectDirName });
      const attemptSync = () => syncSession({
        sessionPath: t.sessionPath,
        repoUrl: repoUrl2,
        hostname: getHostname(),
        engineUrl,
        auth: { issuerUrl: config2.issuer_url, clientId: config2.client_id },
        credentials,
        deps: sessionDeps
      });
      let out = await attemptSync();
      if (out.result.kind === "misdirected" && !reResolved) {
        const placement = await fetchPlacement(
          config2.control_url,
          out.credentials.access_token,
          { fetch: deps.fetch }
        );
        if (!placement) {
          await appendLog(
            `[${basename3(t.sessionPath)}] sync deferred (kept buffer): this tenant is served by another region, and the control plane could not be reached to find out which.`
          );
          continue;
        }
        reResolved = true;
        if (placement.dataPlaneBaseUrl !== engineUrl) {
          await appendLog(
            `Data plane moved: this tenant is served by ${placement.region}. Switching to ${placement.dataPlaneBaseUrl}.`
          );
          engineUrl = placement.dataPlaneBaseUrl;
          await saveEngineUrl(engineUrl);
          if (await mirrorEngineUrlToClaudeEnv(engineUrl)) {
            await appendLog(
              `Search endpoint updated to ${engineUrl}. Restart Claude Code for search to use it.`
            );
          }
          credentials = out.credentials;
          out = await attemptSync();
        }
      }
      if (out.credentials !== credentials) {
        credentials = out.credentials;
      }
      const r = out.result;
      switch (r.kind) {
        case "synced":
          await appendLog(`[${basename3(t.sessionPath)}] synced ${r.synced} chunk(s).`);
          if (r.minVersion) minVersion = r.minVersion;
          await recordSuccess(deps.now());
          lastSuccessAt = deps.now();
          await clearAttempts(t.sessionPath);
          break;
        case "no_tenant":
          sawNoTenant = true;
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "capped":
          cappedReason = r.reason;
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "needs_login":
          sawRefusedRenewal = true;
          if (r.definitive) sawSessionOver = true;
          else refusedRenewal ??= r.message;
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "outage":
          await appendLog(`[${basename3(t.sessionPath)}] sync deferred (kept buffer): ${r.message}`);
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "misdirected":
          await appendLog(
            `[${basename3(t.sessionPath)}] sync deferred (kept buffer): the control plane says this tenant is served here, but the data plane says it is served by${r.region ? ` the ${r.region} region` : " another region"}. They disagree, so no endpoint will work until that is resolved - this is a platform issue, not a login problem.`
          );
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "nothing":
          await clearAttempts(t.sessionPath);
          break;
        case "unchunkable":
          await appendLog(
            `[${basename3(t.sessionPath)}] its transcript is gone and the captured buffer holds no complete exchange to send, so nothing can be delivered. The capture is KEPT and set aside - run \`granthiaai purge\` to delete it.`
          );
          await giveUpNow(t.sessionPath, deps.now());
          break;
      }
    } catch (err) {
      unprocessable.push(basename3(t.sessionPath));
      firstFailure ??= err instanceof Error ? err.message : String(err);
      stoppedEarly = true;
    } finally {
      try {
        await lock.release();
      } catch {
      }
    }
    if (stoppedEarly) break;
    if (sawRefusedRenewal) break;
  }
  if (minVersion && compareVersions(CLIENT_VERSION, minVersion) < 0) {
    await appendLog(
      `A newer Granthia client is required (have ${CLIENT_VERSION}, need ${minVersion}). Update the plugin via /plugin.`
    );
  }
  if (unprocessable.length > 0) {
    const reason = firstFailure ? ` The first error was: ${firstFailure}.` : "";
    const stopped = stoppedEarly ? " The scan stopped there rather than moving on, because work that fails partway may already have renewed the sign-in, and reusing a renewed credential would end the session. The remaining conversations are untouched and are tried on the next run." : "";
    await appendLog(
      `${unprocessable.length} conversation(s) could not be completed this run (first: ${unprocessable[0]}) - a project folder is missing or unwritable, or the disk is full.${reason} They are NOT counted as failures, so nothing is set aside; clear the cause and they sync on the next run.${stopped}`
    );
  }
  if (sawNoTenant) {
    await appendLog("No active tenant yet - data is buffered and will sync once onboarding completes.");
  }
  if (cappedReason === "storage_cap") {
    await appendLog("Storage limit reached - data is buffered and will sync once you free space or upgrade your plan.");
  } else if (cappedReason === "storage_limit") {
    await appendLog(
      "Maximum storage size reached - data is buffered. Raise your maximum storage size in the Granthia dashboard, or delete data, to resume ingest."
    );
  } else if (cappedReason === "suspended") {
    await appendLog("Workspace suspended - data is buffered and will sync once the workspace is reactivated.");
  } else if (cappedReason === "migrating") {
    await appendLog(
      "Your data is being moved to another region - ingest is paused. Nothing is lost: it is buffered and will sync automatically once the move completes."
    );
  }
  if (sawSessionOver) {
    await appendLog(SESSION_EXPIRED_LOG);
  } else if (refusedRenewal) {
    await appendLog(`Sign-in could not be renewed (${refusedRenewal}) - captures are kept and will be retried.`);
  }
}

// src/scheduled-scan.ts
import { mkdir as mkdir12, readFile as readFile14, writeFile as writeFile11 } from "fs/promises";
var FULL_SCAN_INTERVAL_MS = 6 * 60 * 60 * 1e3;
function defaultScheduledScanDeps() {
  return {
    now: () => Date.now(),
    runSync: (payload) => runSync(payload),
    hasCredentials: async () => await readCredentials() !== null
  };
}
async function readLastScan() {
  try {
    const data = JSON.parse(await readFile14(lastFullScanPath(), "utf-8"));
    return typeof data.at === "number" ? data.at : null;
  } catch {
    return null;
  }
}
async function runScheduledScan(deps = defaultScheduledScanDeps()) {
  try {
    if (!await deps.hasCredentials()) return;
    const now = deps.now();
    const last = await readLastScan();
    if (last !== null && now >= last && now - last < FULL_SCAN_INTERVAL_MS) return;
    const lock = await acquireFullScanLock(now);
    if (!lock) return;
    try {
      await mkdir12(granthiaaiDir(), { recursive: true });
      await writeFile11(lastFullScanPath(), JSON.stringify({ at: now }), "utf-8");
      await deps.runSync(null);
    } finally {
      await lock.release();
    }
  } catch {
  }
}

// src/auth-header.ts
var REFRESH_MARGIN_MS = 6e4;
var LOCK_WAIT_MS = 2e3;
var REQUEST_TIMEOUT_MS2 = 2e3;
function sameOrigin(serverUrl, engineUrl) {
  try {
    return new URL(serverUrl).origin === new URL(engineUrl).origin;
  } catch {
    return false;
  }
}
async function authHeader(serverUrl, deps) {
  if (!serverUrl) return {};
  const config2 = await loadConfig();
  if (!sameOrigin(serverUrl, config2.engine_url)) return {};
  const creds = await readCredentials();
  if (creds === null || creds.refresh_rejected_at !== void 0) return {};
  if (creds.expires_at - deps.now() > REFRESH_MARGIN_MS) {
    return { Authorization: `Bearer ${creds.access_token}` };
  }
  const refreshed = await refreshUnderLock(
    { issuerUrl: config2.issuer_url, clientId: config2.client_id },
    creds,
    { ...deps, refreshLockWaitMs: LOCK_WAIT_MS }
  );
  if (refreshed.kind !== "ok") return {};
  return { Authorization: `Bearer ${refreshed.credentials.access_token}` };
}
async function authHeaderCommand() {
  let headers = {};
  try {
    headers = await authHeader(process.env.CLAUDE_CODE_MCP_SERVER_URL, {
      fetch: (input2, init) => fetch(input2, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS2) }),
      now: () => Date.now()
    });
  } catch {
    headers = {};
  }
  process.stdout.write(`${JSON.stringify(headers)}
`);
}

// src/commands/rules.ts
import { lstat as lstat4, readdir as readdir9, readFile as readFile20, rmdir, unlink as unlink3, writeFile as writeFile14 } from "fs/promises";
import { join as join21 } from "path";
import { createInterface } from "readline/promises";

// src/rules/client.ts
var REFRESH_MARGIN_MS2 = 6e4;
var REQUEST_TIMEOUT_MS3 = 1e4;
var RATE_LIMITED = "rate limit exceeded; try again later";
function createRulesClient(deps) {
  async function refreshed(creds) {
    const config2 = await loadConfig();
    const r = await refreshUnderLock({ issuerUrl: config2.issuer_url, clientId: config2.client_id }, creds, {
      fetch: deps.fetch,
      now: deps.now
    });
    if (r.kind === "ok") return r.credentials;
    return r.kind === "rejected" ? { kind: "signed_out" } : { kind: "unreachable" };
  }
  async function request(method, path, body) {
    const config2 = await loadConfig();
    let creds = await readCredentials();
    if (!creds || creds.refresh_rejected_at !== void 0) return { kind: "signed_out" };
    if (creds.expires_at - deps.now() < REFRESH_MARGIN_MS2) {
      const r = await refreshed(creds);
      if ("kind" in r) return r;
      creds = r;
    }
    let engineUrl = config2.engine_url.replace(/\/+$/, "");
    let retriedAuth = false;
    let reResolved = false;
    for (; ; ) {
      let res;
      try {
        res = await deps.fetch(`${engineUrl}${path}`, {
          method,
          headers: {
            authorization: `Bearer ${creds.access_token}`,
            ...body === void 0 ? {} : { "content-type": "application/json" }
          },
          ...body === void 0 ? {} : { body: JSON.stringify(body) },
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS3)
        });
      } catch {
        return { kind: "unreachable" };
      }
      if (res.status === 401 && !retriedAuth) {
        retriedAuth = true;
        const r = await refreshed(creds);
        if ("kind" in r) return r;
        creds = r;
        continue;
      }
      if (res.status === 401) return { kind: "signed_out" };
      if (res.status === 421 && !reResolved) {
        reResolved = true;
        const placement = await fetchPlacement(config2.control_url, creds.access_token, { fetch: deps.fetch });
        if (!placement) return { kind: "unreachable" };
        engineUrl = placement.dataPlaneBaseUrl.replace(/\/+$/, "");
        await saveEngineUrl(engineUrl);
        continue;
      }
      if (res.status >= 500 || res.status === 421) return { kind: "unreachable" };
      const parsed = res.status === 204 ? null : await res.json().catch(() => null);
      if (res.status === 429 && parsed?.error === RATE_LIMITED) return { kind: "rate_limited" };
      return { kind: "response", status: res.status, body: parsed };
    }
  }
  const errorOf = (body) => String(body?.error ?? "");
  return {
    async bundle(targets, at) {
      let path = `/v1/rules/bundle?targets=${targets.join(",")}`;
      if (at) {
        const format = Object.entries(at.format).map(([k, v]) => `${k}:${v}`).join(",");
        path += `&version=${at.version}&format=${format}`;
      }
      const r = await request("GET", path);
      if (r.kind !== "response") return r;
      if (r.status === 200) {
        const parsed = orgRulesBundleResponse.safeParse(r.body);
        return parsed.success ? { kind: "ok", bundle: parsed.data } : { kind: "unreachable" };
      }
      const error2 = errorOf(r.body);
      if (r.status === 404 && error2 === "no org rules have been published") return { kind: "not_published" };
      if (r.status === 404 && /^rules version \d+ not found$/.test(error2)) return { kind: "version_not_found" };
      if (r.status === 400) return { kind: "bad_request", error: error2 };
      return { kind: "unreachable" };
    },
    async report(body) {
      const r = await request("POST", "/v1/rules/report", body);
      if (r.kind !== "response") return r;
      if (r.status === 204) return { kind: "ok" };
      return r.status === 400 || r.status === 429 ? { kind: "refused" } : { kind: "unreachable" };
    },
    async forget(repoUrl2) {
      const r = await request("DELETE", `/v1/rules/report?repo_url=${encodeURIComponent(repoUrl2)}`);
      if (r.kind !== "response") return r;
      return r.status === 204 ? { kind: "ok" } : { kind: "unreachable" };
    }
  };
}

// src/rules/git.ts
import { execFile as execFile6 } from "child_process";
import { access as access4 } from "fs/promises";
import { isAbsolute, join as join13 } from "path";
var NETWORK_TIMEOUT_MS = 5e3;
var ENV = { ...process.env, GIT_TERMINAL_PROMPT: "0", LC_ALL: "C" };
function git(cwd, args, timeout = 0, input2, env = ENV) {
  return new Promise((resolve2) => {
    const child = execFile6("git", args, { cwd, env, timeout, maxBuffer: 64 * 1024 * 1024, encoding: "utf-8" }, (err, stdout) => {
      const code = err ? typeof err.code === "number" ? err.code : -1 : 0;
      resolve2({ ok: !err, code, stdout: stdout ?? "" });
    });
    child.stdin?.on("error", () => {
    });
    child.stdin?.end(input2 ?? "");
  });
}
async function networkEnv(root) {
  if (process.env.GIT_SSH && !process.env.GIT_SSH_COMMAND) return ENV;
  const configured = process.env.GIT_SSH_COMMAND ?? (await git(root, ["config", "--get", "core.sshCommand"])).stdout.trim();
  return { ...ENV, GIT_SSH_COMMAND: `${configured || "ssh"} -o BatchMode=yes` };
}
var exists4 = (p) => access4(p).then(() => true, () => false);
async function repoRoot(cwd) {
  const r = await git(cwd, ["rev-parse", "--show-toplevel"]);
  return r.ok ? r.stdout.trim() : null;
}
async function gitDir(root) {
  const dir = (await git(root, ["rev-parse", "--git-dir"])).stdout.trim();
  return isAbsolute(dir) ? dir : join13(root, dir);
}
async function guardReason(root) {
  const dir = await gitDir(root);
  const has = (name) => exists4(join13(dir, name));
  if (await has("MERGE_HEAD")) return "a merge is in progress";
  if (await has("rebase-apply/applying")) return "a git am is in progress";
  if (await has("rebase-merge") || await has("rebase-apply")) return "a rebase is in progress";
  if (await has("CHERRY_PICK_HEAD")) return "a cherry-pick is in progress";
  if (await has("REVERT_HEAD")) return "a revert is in progress";
  if (await has("BISECT_LOG")) return "a bisect is in progress";
  if ((await git(root, ["ls-files", "-u"])).stdout.trim() !== "") return "there are unresolved merge conflicts";
  const onBranch = (await git(root, ["symbolic-ref", "-q", "HEAD"])).ok;
  if (!onBranch) {
    const tips = (await git(root, ["for-each-ref", "--points-at", "HEAD", "--format=%(refname)", "refs/heads", "refs/remotes"])).stdout;
    if (tips.trim() === "") return "HEAD is a commit that is not the tip of any branch";
  }
  return null;
}
async function trackedPaths(root) {
  return (await git(root, ["ls-files", "-z"])).stdout.split("\0").filter((p) => p !== "");
}
async function headFile(root, path) {
  const r = await git(root, ["show", `HEAD:${path}`]);
  return r.ok ? r.stdout : null;
}
async function headEntry(root, path) {
  const r = await git(root, ["ls-tree", "HEAD", "--", path]);
  const mode = r.stdout.split(/\s/)[0];
  if (!r.ok || !mode) return null;
  const text = await headFile(root, path);
  return text === null ? null : { mode, text };
}
async function refreshUnchanged(root, paths) {
  if (paths.length === 0) return /* @__PURE__ */ new Set();
  const raw = (await git(root, ["--literal-pathspecs", "diff-files", "-z", "--", ...paths])).stdout.split("\0");
  const modified = /* @__PURE__ */ new Set();
  for (let i = 0; i + 1 < raw.length; i += 2) {
    const [before, now, blob, , status] = raw[i].slice(1).split(" ");
    const path = raw[i + 1];
    const same2 = status === "M" && before === now && (await git(root, ["hash-object", "--", path])).stdout.trim() === blob;
    if (same2) await git(root, ["update-index", "--", path]);
    else modified.add(path);
  }
  return modified;
}
async function originUrl(root) {
  const r = await git(root, ["config", "--get", "remote.origin.url"]);
  return r.ok && r.stdout.trim() !== "" ? r.stdout.trim() : null;
}
async function headCommit(root) {
  const r = await git(root, ["rev-parse", "--verify", "-q", "HEAD"]);
  return r.ok ? r.stdout.trim() : null;
}
async function defaultBranch(root) {
  const r = await git(root, ["ls-remote", "--symref", "origin", "HEAD"], NETWORK_TIMEOUT_MS, void 0, await networkEnv(root));
  if (!r.ok) return null;
  const name = /^ref: refs\/heads\/(\S+)\tHEAD$/m.exec(r.stdout)?.[1];
  const tip = /^([0-9a-f]{40,64})\tHEAD$/m.exec(r.stdout)?.[1];
  return name && tip ? { name, tip } : null;
}
async function fetchDefaultLock(root, branch) {
  const fetched = await git(
    root,
    // --refmap= stops git's opportunistic update of origin/<branch> on a named-remote fetch.
    ["fetch", "-q", "--no-tags", "--no-write-fetch-head", "--refmap=", "origin", `+refs/heads/${branch}:refs/granthiaai/default`],
    NETWORK_TIMEOUT_MS,
    void 0,
    await networkEnv(root)
  );
  if (!fetched.ok) return null;
  const r = await git(root, ["show", "refs/granthiaai/default:.granthiaai/rules.lock.json"]);
  return r.ok ? r.stdout : null;
}
async function ignoredBy(root, paths) {
  if (paths.length === 0) return [];
  const r = await git(root, ["check-ignore", "-v", "-z", "--stdin"], 0, paths.map((p) => `${p}\0`).join(""));
  if (r.code !== 0) return [];
  const f = r.stdout.split("\0");
  const out = [];
  for (let i = 0; i + 3 < f.length; i += 4) {
    if (f[i + 2].startsWith("!")) continue;
    out.push({ source: f[i], line: Number(f[i + 1]), pattern: f[i + 2], path: f[i + 3] });
  }
  return out;
}

// src/rules/lock-file.ts
import { lstat, realpath } from "fs/promises";
import { dirname as dirname5, join as join14, sep as sep2 } from "path";

// src/rules/tools.ts
var SUPPORTED_TOOLS = ORG_RULES_TOOLS;
var TOOL_NAMES = {
  claude: "Claude",
  codex: "Codex",
  copilot: "Copilot",
  grok: "Grok Build",
  antigravity: "Antigravity"
};
var CHOOSE = `Choose from ${SUPPORTED_TOOLS.join(", ")}.`;
var NO_TOOLS = `No tools given. ${CHOOSE}`;
var isSupported = (id) => SUPPORTED_TOOLS.includes(id);
function parseTools(raw) {
  const ids = raw.split(",").map((t) => t.trim()).filter((t) => t !== "");
  if (ids.length === 0) return { ok: false, line: NO_TOOLS };
  const unknown2 = ids.find((id) => !isSupported(id));
  if (unknown2 !== void 0) return { ok: false, line: `Unknown tool: ${unknown2}. ${CHOOSE}` };
  return { ok: true, tools: SUPPORTED_TOOLS.filter((t) => ids.includes(t)) };
}
var TRACES = {
  claude: ["CLAUDE.md", ".claude/"],
  codex: ["AGENTS.override.md", ".codex/"],
  copilot: [".github/copilot-instructions.md", ".github/instructions/"],
  grok: [".cursor/", ".grok/"],
  antigravity: ["GEMINI.md", ".agent/", ".agents/rules/", ".agents/workflows/"]
};
function detectTools(tracked) {
  const matches = (trace) => (p) => trace.endsWith("/") ? p.startsWith(trace) : p === trace;
  return SUPPORTED_TOOLS.filter((tool) => TRACES[tool].some((trace) => tracked.some(matches(trace))));
}
var bundleTargets = (tools) => tools.filter((t) => t !== "codex");
var toolNames = (tools) => tools.map((t) => TOOL_NAMES[t]).join(", ");

// src/rules/lock-file.ts
var LOCK_PATH = ".granthiaai/rules.lock.json";
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var isPosInt = (v) => Number.isInteger(v) && v > 0;
var isToolList = (v) => Array.isArray(v) && v.every((t) => SUPPORTED_TOOLS.includes(t)) && new Set(v).size === v.length;
var ordered = (tools) => SUPPORTED_TOOLS.filter((t) => tools.includes(t));
function parseEntry(v) {
  if (!isObj(v) || typeof v.path !== "string") return null;
  if (v.skipped === "symlink-to-claude-md" && v.kind === "region") return { path: v.path, kind: "region", skipped: "symlink-to-claude-md" };
  if ((v.kind === "whole" || v.kind === "region") && typeof v.sha256 === "string" && /^[0-9a-f]{64}$/.test(v.sha256)) {
    return { path: v.path, kind: v.kind, sha256: v.sha256 };
  }
  return null;
}
function parseLock(text) {
  let v;
  try {
    v = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isObj(v) || v.schema !== 1 || !isPosInt(v.rules_version) || !isObj(v.format_version)) return null;
  if (!Object.values(v.format_version).every(isPosInt)) return null;
  if (!isToolList(v.tools) || !isToolList(v.declined) || !Array.isArray(v.files)) return null;
  const files = v.files.map(parseEntry);
  if (files.some((f) => f === null)) return null;
  return {
    schema: 1,
    rules_version: v.rules_version,
    format_version: v.format_version,
    tools: ordered(v.tools),
    declined: ordered(v.declined),
    files
  };
}
function serializeLock(lock) {
  const { schema, rules_version, format_version, tools, declined, files } = lock;
  return `${JSON.stringify({ schema, rules_version, format_version, tools, declined, files }, null, 2)}
`;
}
var UnsafePathError = class extends Error {
  constructor(path) {
    super(`unsafe managed path: ${path}`);
    this.path = path;
    this.name = "UnsafePathError";
  }
  path;
};
var MANAGED = [
  /^\.(claude|grok|agents)\/rules\/granthiaai-[a-z0-9-]+\.md$/,
  /^\.cursor\/rules\/granthiaai-[a-z0-9-]+\.mdc$/,
  /^\.github\/instructions\/granthiaai-[a-z0-9-]+\.instructions\.md$/
];
async function assertManagedPath(root, path) {
  if (path !== "AGENTS.md" && !MANAGED.some((re) => re.test(path))) throw new UnsafePathError(path);
  const realRoot = await realpath(root);
  let dir = dirname5(join14(root, path));
  while (dir.length >= root.length) {
    const exists5 = await lstat(dir).then(() => true, () => false);
    if (exists5) {
      const real = await realpath(dir);
      if (real !== realRoot && !real.startsWith(realRoot + sep2)) throw new UnsafePathError(path);
      return;
    }
    dir = dirname5(dir);
  }
}

// src/rules/region.ts
var BEGIN = /^<!-- granthiaai:org-rules r(\d+) agents-f(\d+) sha256:[0-9a-f]{64} BEGIN - managed by Granthia, edit in the dashboard -->$/;
var endLine = (n, f) => `<!-- granthiaai:org-rules r${n} agents-f${f} END -->`;
function lines(text) {
  const out = [];
  let pos = 0;
  while (pos < text.length) {
    const nl = text.indexOf("\n", pos);
    const end = nl === -1 ? text.length : nl + 1;
    out.push({ text: text.slice(pos, end).replace(/\r?\n$/, ""), start: pos, end });
    pos = end;
  }
  return out;
}
function findRegion(text, key) {
  const all = lines(text);
  for (let i = 0; i < all.length; i++) {
    const line = all[i];
    const bom = line.start === 0 && line.text.startsWith("\uFEFF") ? 1 : 0;
    const m = BEGIN.exec(line.text.slice(bom));
    if (!m) continue;
    const [, n = "", f = ""] = m;
    if (key && (Number(n) !== key.version || Number(f) !== key.format)) continue;
    const close = all.slice(i + 1).find((l) => l.text === endLine(n, f));
    if (!close) continue;
    const start = line.start + bom;
    const raw = text.slice(start, close.end).replace(/\r\n/g, "\n");
    return { start, end: close.end, block: raw.endsWith("\n") ? raw : `${raw}
` };
  }
  return null;
}
var toCrlf = (s) => s.replace(/\r?\n/g, "\r\n");
function replaceRegion(text, at, content) {
  const crlf = text.slice(at.start, at.end).includes("\r\n");
  return text.slice(0, at.start) + (crlf ? toCrlf(content) : content) + text.slice(at.end);
}
function insertRegion(text, content) {
  if (!text) return content;
  const bom = text.startsWith("\uFEFF") ? "\uFEFF" : "";
  const rest = text.slice(bom.length);
  const crlf = rest.includes("\r\n");
  return bom + (crlf ? toCrlf(content) : content) + (crlf ? "\r\n" : "\n") + rest;
}
function removeRegion(text, at) {
  let after = text.slice(at.end);
  if (after.startsWith("\r\n")) after = after.slice(2);
  else if (after.startsWith("\n")) after = after.slice(1);
  return text.slice(0, at.start) + after;
}

// src/rules/repo-view.ts
import { isUtf8 } from "buffer";
import { lstat as lstat2, readFile as readFile15, realpath as realpath2 } from "fs/promises";
import { join as join15 } from "path";
async function agentsIsUtf8(root) {
  const full = join15(root, "AGENTS.md");
  if (!(await lstat2(full).catch(() => null))?.isFile()) return true;
  return isUtf8(await readFile15(full));
}
function workingTreeView(root) {
  return {
    async read(path) {
      const s = await lstat2(join15(root, path)).catch(() => null);
      if (!s?.isFile()) return null;
      return readFile15(join15(root, path), "utf-8");
    },
    async isAgentsLinkToClaude() {
      const s = await lstat2(join15(root, "AGENTS.md")).catch(() => null);
      if (!s?.isSymbolicLink()) return false;
      const [target, claude] = await Promise.all([
        realpath2(join15(root, "AGENTS.md")).catch(() => null),
        realpath2(join15(root, "CLAUDE.md")).catch(() => null)
      ]);
      return target !== null && target === claude;
    },
    tracked: () => trackedPaths(root)
  };
}
var SYMLINK = "120000";
var linksToClaude = (text) => text.replace(/^\.\//, "") === "CLAUDE.md";
function headView(root) {
  return {
    async read(path) {
      const entry = await headEntry(root, path);
      return entry && entry.mode !== SYMLINK ? entry.text : null;
    },
    async isAgentsLinkToClaude() {
      const entry = await headEntry(root, "AGENTS.md");
      return entry?.mode === SYMLINK && linksToClaude(entry.text);
    },
    tracked: () => trackedPaths(root)
  };
}

// src/rules/hash.ts
import { createHash as createHash4 } from "crypto";
function rulesSha256(text) {
  return createHash4("sha256").update(text.replace(/\r\n/g, "\n"), "utf8").digest("hex");
}

// src/rules/findings.ts
var OVERRIDE = "AGENTS.override.md";
async function localFindings(view, lock) {
  const out = [];
  const claudeOnly = lock.tools.length === 1 && lock.tools[0] === "claude";
  for (const e of lock.files) {
    if ("skipped" in e) {
      if (!claudeOnly || !await view.isAgentsLinkToClaude()) out.push({ state: "missing", path: e.path });
      continue;
    }
    const text = await view.read(e.path);
    if (e.kind === "region") {
      const format = lock.format_version.agents;
      const found = text === null || format === void 0 ? null : findRegion(text, { version: lock.rules_version, format });
      if (!found) out.push({ state: "missing", path: e.path });
      else if (rulesSha256(found.block) !== e.sha256) out.push({ state: "modified", path: e.path });
      continue;
    }
    if (text === null) out.push({ state: "missing", path: e.path });
    else if (rulesSha256(text) !== e.sha256) out.push({ state: "modified", path: e.path });
  }
  const tracked = await view.tracked();
  if (lock.tools.includes("codex") && (tracked.includes(OVERRIDE) || await view.read(OVERRIDE) !== null)) {
    out.push({ state: "shadowed" });
  }
  for (const tool of detectTools(tracked)) {
    if (!lock.tools.includes(tool) && !lock.declined.includes(tool)) out.push({ state: "new_tool", tool });
  }
  return out;
}
function serverFindings(lock, atLockVersion, latest) {
  const out = [];
  if (atLockVersion) {
    const tampered = (path) => out.push({ state: "tampered", path, version: lock.rules_version });
    const inLock = new Map(lock.files.map((e) => [e.path, e]));
    for (const f of atLockVersion.files) {
      const e = inLock.get(f.path);
      if (!e) tampered(f.path);
      else if (!("skipped" in e) && e.sha256 !== f.sha256) tampered(f.path);
    }
    const published = new Set(atLockVersion.files.map((f) => f.path));
    for (const e of lock.files) if (!published.has(e.path)) tampered(e.path);
  }
  if (latest.rules_version > lock.rules_version) {
    out.push({ state: "behind", from: lock.rules_version, to: latest.rules_version });
    return out;
  }
  for (const key of ["agents", ...bundleTargets(lock.tools)]) {
    const have = lock.format_version[key];
    const next = latest.format_version[key];
    if (have !== void 0 && next !== void 0 && next > have) out.push({ state: "behind_format", tool: key });
  }
  return out;
}
function reportStates(findings) {
  const present = new Set(findings.map((f) => f.state));
  return ORG_RULES_REPORT_STATES.filter((s) => present.has(s));
}
var FIX = "Fix: granthiaai rules sync";
function formatName(tool, lock) {
  if (tool !== "agents") return TOOL_NAMES[tool];
  const readers = lock.tools.filter((t) => t !== "claude");
  return readers.length === 0 ? TOOL_NAMES.claude : toolNames(readers);
}
function findingLine(f, lock) {
  switch (f.state) {
    case "modified":
      return `modified: ${f.path} differs from the org rules. ${FIX}`;
    case "missing":
      return `missing: ${f.path}. ${FIX}`;
    case "tampered":
      return `tampered: ${f.path} does not match what Granthia published for v${f.version}. ${FIX}`;
    case "behind":
      return `behind: this repo has v${f.from}; the latest is v${f.to}. ${FIX}`;
    case "behind_format":
      return `behind: the ${formatName(f.tool, lock)} files use an older format. ${FIX}`;
    case "shadowed":
      return "shadowed: AGENTS.override.md hides the org rules from Codex. Fix: move its content into AGENTS.md or delete it";
    case "new_tool":
      return `new_tool: ${TOOL_NAMES[f.tool]} files were added to this repo. Fix: granthiaai rules sync --add ${f.tool} (or --remove ${f.tool} to decline)`;
  }
}
var findingLines = (findings, lock) => [...new Set(findings.map((f) => findingLine(f, lock)))];

// src/rules/report.ts
import { access as access5 } from "fs/promises";
import { join as join16 } from "path";
async function reportCommittedState(root, client, opts) {
  const origin = await originUrl(root);
  if (!origin || /^([a-z]:|\.{1,2})[\\/]/i.test(origin)) return "skipped";
  const repoUrl2 = canonicalizeRepoUrl(origin);
  if (!isCanonicalRepoUrl(repoUrl2)) return "skipped";
  const [tip, head] = await Promise.all([defaultBranch(root), headCommit(root)]);
  if (!tip || tip.tip !== head) return "skipped";
  const committed = await headFile(root, LOCK_PATH);
  if (committed === null) {
    const onDisk = await access5(join16(root, LOCK_PATH)).then(() => true, () => false);
    if (onDisk || !opts.allowForget) return "skipped";
    return (await client.forget(repoUrl2)).kind === "ok" ? "forgotten" : "skipped";
  }
  const lock = parseLock(committed);
  if (!lock) return "skipped";
  let states = ["disabled"];
  if (opts.enabled) {
    const findings = await localFindings(headView(root), lock);
    const at = await client.bundle(bundleTargets(lock.tools), { version: lock.rules_version, format: lock.format_version });
    if (at.kind === "ok") findings.push(...serverFindings(lock, at.bundle, at.bundle));
    states = reportStates(findings);
  }
  const sent = await client.report({
    repo_url: repoUrl2,
    rules_version: lock.rules_version,
    format_version: lock.format_version,
    targets: lock.tools,
    states
  });
  return sent.kind === "ok" ? "reported" : "skipped";
}

// src/rules/apply.ts
import { lstat as lstat3, mkdir as mkdir13, open as open4, readdir as readdir8, readFile as readFile16, rename as rename9, rm as rm13, stat as stat6, unlink as unlink2 } from "fs/promises";
import { randomBytes as randomBytes2 } from "crypto";
import { basename as basename4, dirname as dirname6, join as join17, relative as relative2 } from "path";
var RefusedPath = class extends Error {
  constructor(source, path) {
    super(`refused path from the ${source}: ${path}`);
    this.source = source;
    this.path = path;
    this.name = "RefusedPath";
  }
  source;
  path;
};
var NotUtf8 = class extends Error {
  constructor() {
    super("AGENTS.md is not saved as UTF-8");
    this.name = "NotUtf8";
  }
};
var MARKED_SHA = /^<!-- granthiaai:org-rules r\d+ agents-f\d+ sha256:([0-9a-f]{64}) BEGIN /;
function selfConsistent(block) {
  const lines2 = block.replace(/\n$/, "").split("\n");
  const sha = MARKED_SHA.exec(lines2[0] ?? "")?.[1];
  return sha !== void 0 && rulesSha256(lines2.slice(1, -1).join("\n")) === sha;
}
var COPY_MAX_AGE_MS = 30 * 864e5;
var sameText = (a, b) => a === b || a !== null && b !== null && rulesSha256(a) === rulesSha256(b);
async function checkPath(root, source, path) {
  try {
    await assertManagedPath(root, path);
  } catch (err) {
    if (err instanceof UnsafePathError) throw new RefusedPath(source, path);
    throw err;
  }
  const s = await lstat3(join17(root, path)).catch(() => null);
  if (s?.isSymbolicLink() && path !== "AGENTS.md") throw new RefusedPath(source, path);
}
var stamp = (d) => d.toISOString().replace(/\.\d{3}Z$/, "Z").replace(/[-:]/g, "");
async function saveCopy(input2, path, text) {
  const dir = join17(input2.gitDir, "granthiaai", "reverted");
  await mkdir13(dir, { recursive: true });
  const base = `${path.replace(/\//g, "__")}.${stamp(input2.now)}`;
  for (let n = 1; ; n++) {
    const full = join17(dir, n === 1 ? base : `${base}-${n}`);
    try {
      const fh = await open4(full, "wx");
      await fh.writeFile(text);
      await fh.close();
      return relative2(input2.root, full);
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
    }
  }
}
async function cleanCopies(input2) {
  const dir = join17(input2.gitDir, "granthiaai", "reverted");
  const names = await readdir8(dir).catch(() => []);
  for (const name of names) {
    const s = await stat6(join17(dir, name)).catch(() => null);
    if (s && input2.now.getTime() - s.mtimeMs > COPY_MAX_AGE_MS) await rm13(join17(dir, name), { force: true });
  }
}
var readOrNull = (p) => readFile16(p, "utf-8").catch(() => null);
async function writeAtomic(full, text) {
  await mkdir13(dirname6(full), { recursive: true });
  const tmp = join17(dirname6(full), `.${basename4(full)}.${process.pid}.${randomBytes2(6).toString("hex")}.granthiaai-tmp`);
  const fh = await open4(tmp, "wx");
  try {
    await fh.writeFile(text);
  } finally {
    await fh.close();
  }
  return tmp;
}
async function applyBundle(input2) {
  const { root, target, previous, previousBundle } = input2;
  for (const f of target.files) await checkPath(root, "bundle", f.path);
  for (const e of previous?.files ?? []) await checkPath(root, "lock", e.path);
  if ((await lstat3(join17(root, ".granthiaai")).catch(() => null))?.isSymbolicLink()) throw new RefusedPath("lock", LOCK_PATH);
  await cleanCopies(input2);
  const view = workingTreeView(root);
  const linked = await view.isAgentsLinkToClaude();
  if (!linked && (await lstat3(join17(root, "AGENTS.md")).catch(() => null))?.isSymbolicLink()) {
    throw new RefusedPath("bundle", "AGENTS.md");
  }
  const prevContent = (path) => previousBundle?.files.find((f) => f.path === path)?.content ?? null;
  const prevSha = (path) => {
    const e = previous?.files.find((f) => f.path === path);
    return e && !("skipped" in e) ? e.sha256 : null;
  };
  const handEdited = (current, path) => {
    const prev = prevContent(path);
    if (prev !== null) return !sameText(current, prev);
    const sha = prevSha(path);
    if (sha !== null) return rulesSha256(current) !== sha;
    return !(path === "AGENTS.md" && selfConsistent(current));
  };
  const keys = [];
  if (previous?.format_version.agents) keys.push({ version: previous.rules_version, format: previous.format_version.agents });
  if (target.format_version.agents) keys.push({ version: target.rules_version, format: target.format_version.agents });
  const locate = (text) => keys.map((k) => findRegion(text, k)).find((r) => r !== null) ?? findRegion(text, null);
  const ops = [];
  const entries = [];
  let agentsLinkWarning = false;
  for (const f of target.files) {
    if (f.kind === "region") {
      if (linked) {
        entries.push({ path: f.path, kind: "region", skipped: "symlink-to-claude-md" });
        if (!(input2.tools.length === 1 && input2.tools[0] === "claude")) agentsLinkWarning = true;
        continue;
      }
      entries.push({ path: f.path, kind: f.kind, sha256: f.sha256 });
      const text = await view.read(f.path);
      const found = text === null ? null : locate(text);
      if (found && rulesSha256(found.block) === f.sha256) continue;
      if (!await agentsIsUtf8(root)) throw new NotUtf8();
      const after = found && text !== null ? replaceRegion(text, found, f.content) : insertRegion(text, f.content);
      ops.push({ path: f.path, before: text, after, ...found && handEdited(found.block, f.path) ? { copy: found.block } : {} });
      continue;
    }
    entries.push({ path: f.path, kind: f.kind, sha256: f.sha256 });
    const current = await view.read(f.path);
    if (current !== null && rulesSha256(current) === f.sha256) continue;
    ops.push({ path: f.path, before: current, after: f.content, ...current !== null && handEdited(current, f.path) ? { copy: current } : {} });
  }
  const kept = new Set(target.files.map((f) => f.path));
  for (const e of previous?.files ?? []) {
    if (kept.has(e.path) || e.kind !== "whole") continue;
    const current = await view.read(e.path);
    if (current === null) continue;
    ops.push({ path: e.path, before: current, after: null, ...handEdited(current, e.path) ? { copy: current } : {} });
  }
  const result = { changed: [], reverted: [], skippedChanged: null, agentsLinkWarning };
  for (const op of ops) {
    const full = join17(root, op.path);
    await input2.onWrite?.();
    const tmp = op.after === null ? null : await writeAtomic(full, op.after);
    await input2.beforeRename?.(op.path);
    if (await readOrNull(full) !== op.before) {
      if (tmp) await rm13(tmp, { force: true });
      result.skippedChanged = op.path;
      await refreshUnchanged(root, result.changed.map((c) => c.path));
      return result;
    }
    try {
      if (op.copy !== void 0) result.reverted.push({ path: op.path, copy: await saveCopy(input2, op.path, op.copy) });
      if (tmp) await rename9(tmp, full);
      else await unlink2(full);
    } catch (err) {
      if (tmp) await rm13(tmp, { force: true });
      throw err;
    }
    result.changed.push({ path: op.path, removed: op.after === null });
  }
  const lock = {
    schema: 1,
    rules_version: target.rules_version,
    format_version: target.format_version,
    tools: input2.tools,
    declined: input2.declined,
    files: entries
  };
  const lockText = serializeLock(lock);
  const lockFull = join17(root, LOCK_PATH);
  const lockNow = await readOrNull(lockFull);
  if (lockNow !== lockText && (!sameText(lockNow, lockText) || (await refreshUnchanged(root, [LOCK_PATH])).has(LOCK_PATH))) {
    await input2.onWrite?.();
    const tmp = await writeAtomic(lockFull, lockText);
    await rename9(tmp, lockFull).catch(async (err) => {
      await rm13(tmp, { force: true });
      throw err;
    });
    result.changed.push({ path: LOCK_PATH, removed: false });
  }
  await refreshUnchanged(root, [...target.files.map((f) => f.path), LOCK_PATH]);
  return result;
}
function restoredAgents(text, atHead) {
  const headRegion = atHead === null ? null : findRegion(atHead, null);
  const here = text === null ? null : findRegion(text, null);
  if (text === null || !here) return headRegion ? insertRegion(text, headRegion.block) : text;
  if (here.block === headRegion?.block) return text;
  const restored = headRegion ? replaceRegion(text, here, headRegion.block) : removeRegion(text, here);
  return restored.replace(/^\uFEFF/, "").trim() === "" && atHead === null ? null : restored;
}
async function restoreToHead(root, gitDir2, now, disk, head, onWrite) {
  const paths = [...new Set([...disk?.files ?? [], ...head?.files ?? []].map((e) => e.path))];
  for (const p of paths) await checkPath(root, "lock", p);
  if ((await lstat3(join17(root, ".granthiaai")).catch(() => null))?.isSymbolicLink()) throw new RefusedPath("lock", LOCK_PATH);
  const known = (path) => new Set(
    [...disk?.files ?? [], ...head?.files ?? []].filter((e) => e.path === path && !("skipped" in e)).map((e) => e.sha256)
  );
  const view = workingTreeView(root);
  if (paths.includes("AGENTS.md") && !await agentsIsUtf8(root)) {
    const text = await view.read("AGENTS.md");
    if (restoredAgents(text, await headFile(root, "AGENTS.md")) !== text) throw new NotUtf8();
  }
  const modified = await refreshUnchanged(root, [...paths, LOCK_PATH]);
  const changed = [];
  const reverted = [];
  const put = async (path, before, text, copy) => {
    const full = join17(root, path);
    const onDisk = await readOrNull(full);
    if (onDisk === text || sameText(onDisk, text) && !modified.has(path)) return;
    await onWrite?.();
    if (await readOrNull(full) !== before) return;
    if (copy !== void 0) reverted.push({ path, copy: await saveCopy({ root, gitDir: gitDir2, now }, path, copy) });
    if (text === null) {
      await unlink2(full);
    } else {
      const tmp = await writeAtomic(full, text);
      await rename9(tmp, full).catch(async (err) => {
        await rm13(tmp, { force: true });
        throw err;
      });
    }
    changed.push(path);
  };
  for (const path of paths) {
    const atHead = await headFile(root, path);
    if (path !== "AGENTS.md") {
      const current = await readOrNull(join17(root, path));
      const edited2 = current !== null && !sameText(current, atHead) && !known(path).has(rulesSha256(current));
      await put(path, current, atHead, edited2 ? current : void 0);
      continue;
    }
    if (await view.isAgentsLinkToClaude()) continue;
    const text = await view.read(path);
    const headBlock = atHead === null ? void 0 : findRegion(atHead, null)?.block;
    const here = text === null ? null : findRegion(text, null);
    const edited = here && here.block !== headBlock && !known(path).has(rulesSha256(here.block)) && !selfConsistent(here.block);
    await put(path, text, restoredAgents(text, atHead), edited ? here.block : void 0);
  }
  const lockNow = await readOrNull(join17(root, LOCK_PATH));
  await put(LOCK_PATH, lockNow, await headFile(root, LOCK_PATH));
  await refreshUnchanged(root, [...paths, LOCK_PATH]);
  return { changed, reverted };
}

// src/rules/sync-lock.ts
import { randomBytes as randomBytes3 } from "crypto";
import { link, mkdir as mkdir14, open as open5, readFile as readFile17, rename as rename10, rm as rm14, writeFile as writeFile12 } from "fs/promises";
import { hostname as hostname4 } from "os";
import { join as join18 } from "path";
var OTHER_HOST_STALE_MS = 2 * 60 * 1e3;
var WRITE_MARK = "rules-sync.mark";
var readWriteMark = (gitDir2) => readFile17(join18(gitDir2, "granthiaai", WRITE_MARK), "utf-8").catch(() => null);
function alive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err.code === "EPERM";
  }
}
async function liveHolder(path, now) {
  let h;
  try {
    h = JSON.parse(await readFile17(path, "utf-8"));
  } catch {
    return null;
  }
  if (typeof h.pid !== "number" || typeof h.host !== "string" || typeof h.at !== "number") return null;
  return (h.host === hostname4() ? alive(h.pid) : now - h.at <= OTHER_HOST_STALE_MS) ? h : null;
}
var stale = async (path, now) => await liveHolder(path, now) === null;
async function syncWriting(gitDir2, now) {
  const holder = await liveHolder(join18(gitDir2, "granthiaai", "rules-sync.lock"), now);
  if (!holder) return false;
  return holder.token === void 0 || holder.token === await readWriteMark(gitDir2);
}
async function acquireSyncLock(gitDir2, now) {
  const dir = join18(gitDir2, "granthiaai");
  const path = join18(dir, "rules-sync.lock");
  await mkdir14(dir, { recursive: true });
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const fh = await open5(path, "wx");
      const token = randomBytes3(8).toString("hex");
      await fh.writeFile(JSON.stringify({ pid: process.pid, host: hostname4(), at: now, token }));
      await fh.close();
      let marked = false;
      return {
        writing: async () => {
          if (marked) return;
          await rm14(join18(dir, WRITE_MARK), { force: true });
          await writeFile12(join18(dir, WRITE_MARK), token);
          marked = true;
        },
        release: () => rm14(path, { force: true })
      };
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
      if (attempt > 0 || !await stale(path, now)) return null;
      const aside = `${path}.${process.pid}.${randomBytes3(4).toString("hex")}`;
      try {
        await rename10(path, aside);
      } catch {
        return null;
      }
      if (!await stale(aside, now)) {
        await link(aside, path).catch(() => void 0);
        await rm14(aside, { force: true });
        return null;
      }
      await rm14(aside, { force: true });
    }
  }
  return null;
}

// src/rules/sync-core.ts
var failed = (kind) => ({
  kind: "failed",
  failure: kind === "signed_out" || kind === "rate_limited" || kind === "not_published" ? kind : "unreachable"
});
async function deferredTo(root, version2) {
  const branch = await defaultBranch(root);
  if (!branch) return null;
  const text = await fetchDefaultLock(root, branch.name);
  const remote = text === null ? null : parseLock(text);
  return remote && remote.rules_version >= version2 ? branch.name : null;
}
var sameList = (a, b) => a.join(",") === b.join(",");
async function syncRepo(input2, deps) {
  const { root, previous } = input2;
  const reason = await guardReason(root);
  if (reason) return { kind: "guarded", reason };
  const dir = await gitDir(root);
  const held = input2.lock ?? await acquireSyncLock(dir, deps.now().getTime());
  if (!held) return { kind: "busy" };
  try {
    const latest = await deps.client.bundle(bundleTargets(input2.tools));
    if (latest.kind !== "ok") return failed(latest.kind);
    const target = latest.bundle;
    if (!target.enabled) return { kind: "paused" };
    const sameTools = previous !== null && sameList(previous.tools, input2.tools) && sameList(previous.declined, input2.declined);
    if (input2.mode === "manual" && previous && sameTools && target.rules_version > previous.rules_version) {
      const branch = await deferredTo(root, target.rules_version);
      if (branch) return { kind: "deferred", version: target.rules_version, branch };
    }
    if (input2.mode === "session" && sameTools) {
      const headText = await headFile(root, LOCK_PATH);
      const head = headText === null ? null : parseLock(headText);
      const headTools = head !== null && sameList(head.tools, input2.tools) && sameList(head.declined, input2.declined);
      if (head && headTools && target.rules_version > head.rules_version) {
        const branch = await deferredTo(root, target.rules_version);
        if (branch) {
          let restored;
          try {
            restored = await restoreToHead(root, dir, deps.now(), previous, head, held.writing);
          } catch (err) {
            if (err instanceof NotUtf8) return { kind: "not_utf8" };
            if (!(err instanceof RefusedPath)) throw err;
            return { kind: "refused", source: err.source, path: err.path };
          }
          return { kind: "deferred", version: target.rules_version, branch, reverted: restored.reverted.map((r) => r.path) };
        }
      }
    }
    let previousBundle = null;
    if (previous) {
      const at = await deps.client.bundle(bundleTargets(previous.tools), { version: previous.rules_version, format: previous.format_version });
      if (at.kind === "ok") previousBundle = at.bundle;
      else if (at.kind !== "version_not_found" && at.kind !== "bad_request") return failed(at.kind);
    }
    let result;
    try {
      result = await applyBundle({
        root,
        gitDir: dir,
        target,
        previous,
        previousBundle,
        tools: input2.tools,
        declined: input2.declined,
        now: deps.now(),
        onWrite: held.writing,
        ...deps.beforeRename ? { beforeRename: deps.beforeRename } : {}
      });
    } catch (err) {
      if (err instanceof NotUtf8) return { kind: "not_utf8" };
      if (!(err instanceof RefusedPath)) throw err;
      return { kind: "refused", source: err.source, path: err.path };
    }
    if (result.skippedChanged) return { kind: "partial", path: result.skippedChanged, changed: result.changed.map((c) => c.path), reverted: result.reverted };
    return { kind: "applied", previous, target, tools: input2.tools, result };
  } finally {
    if (!input2.lock) await held.release();
  }
}

// src/commands/rules-notice.ts
import { readFile as readFile19 } from "fs/promises";
import { join as join20, relative as relative3 } from "path";

// src/rules/session-cache.ts
import { createHash as createHash5, randomBytes as randomBytes4 } from "crypto";
import { mkdir as mkdir15, readFile as readFile18, rename as rename11, rm as rm15, writeFile as writeFile13 } from "fs/promises";
import { join as join19, resolve } from "path";
var shownPathFor = (gitDir2) => `${pathFor(gitDir2)}.shown`;
async function fileState(root, path) {
  const text = await readFile18(join19(root, path), "utf-8").catch(() => null);
  return text === null ? "absent" : createHash5("sha256").update(text).digest("hex");
}
var pathFor = (gitDir2) => join19(granthiaaiDir(), "rules", `${createHash5("sha256").update(resolve(gitDir2)).digest("hex")}.json`);
var outcomeKey = (e) => JSON.stringify([e.refreshed_at, e.outcome]);
function valid(v, gitDir2) {
  const e = v;
  return !!e && e.schema === 1 && e.git_dir === resolve(gitDir2) && typeof e.enabled === "boolean" && typeof e.refreshed_at === "number" && typeof e.shown === "boolean" && (e.outcome === null || typeof e.outcome === "object" && typeof e.outcome.kind === "string");
}
async function readTreeEntry(gitDir2) {
  try {
    const v = JSON.parse(await readFile18(pathFor(gitDir2), "utf-8"));
    if (!valid(v, gitDir2)) return null;
    const shown = await readFile18(shownPathFor(gitDir2), "utf-8").catch(() => null);
    return { ...v, shown: v.shown || shown === outcomeKey(v) };
  } catch {
    return null;
  }
}
async function replaceFile2(path, text) {
  await mkdir15(join19(granthiaaiDir(), "rules"), { recursive: true });
  const tmp = `${path}.${process.pid}.${randomBytes4(4).toString("hex")}`;
  await writeFile13(tmp, text, { mode: 384 });
  await rename11(tmp, path);
}
var writeTreeEntry = (entry) => replaceFile2(pathFor(entry.git_dir), JSON.stringify({ ...entry, git_dir: resolve(entry.git_dir) }));
var markShown = (entry) => replaceFile2(shownPathFor(entry.git_dir), outcomeKey(entry));
var clearShown = (gitDir2) => rm15(shownPathFor(gitDir2), { force: true });
async function deleteTreeEntry(gitDir2) {
  await rm15(pathFor(gitDir2), { force: true });
  await clearShown(gitDir2);
}

// src/commands/rules-notice.ts
var readOrNull2 = (p) => readFile19(p, "utf-8").catch(() => null);
async function changedFromHead(root, disk, head) {
  const paths = new Set([...disk.files, ...head?.files ?? []].filter((e) => !("skipped" in e)).map((e) => e.path));
  paths.add(LOCK_PATH);
  let n = 0;
  for (const p of paths) if (await readOrNull2(join20(root, p)) !== await headFile(root, p)) n++;
  return n;
}
async function rulesNotice(input2) {
  const root = await repoRoot(input2.cwd);
  if (!root) return null;
  const dir = await gitDir(root);
  const writing = async () => syncWriting(dir, Date.now());
  const mark = await readWriteMark(dir);
  const quiet = await writing();
  const diskText = await workingTreeView(root).read(LOCK_PATH);
  const lock = diskText === null ? null : parseLock(diskText);
  if (!lock) return null;
  const entry = await readTreeEntry(dir);
  if (entry && !entry.enabled) return null;
  const outcome = entry?.outcome ?? null;
  const unshown = entry !== null && !entry.shown;
  const lines2 = [];
  const revertedFiles = outcome?.kind === "reverted" ? outcome.files : outcome?.kind === "deferred" ? outcome.reverted ?? [] : [];
  if (unshown && revertedFiles.length > 0) {
    lines2.push(
      `Org rules: reverted a hand edit in ${revertedFiles.join(", ")} (copy in ${relative3(root, dir)}/granthiaai/reverted/). Rules change in the Granthia dashboard.`
    );
  }
  const findings = quiet ? [] : await localFindings(workingTreeView(root), lock);
  const blocked = outcome?.kind === "not_utf8" && !await agentsIsUtf8(root);
  for (const f of findings) {
    if (blocked && "path" in f && f.path === "AGENTS.md") continue;
    if ("path" in f && entry?.part_way?.[f.path] === await fileState(root, f.path)) continue;
    if (f.state === "missing") lines2.push(`Org rules: ${f.path} is missing. It is restored at the next sync.`);
    if (f.state === "modified") lines2.push(`Org rules: ${f.path} was edited. It is restored at the next sync.`);
  }
  if (unshown && outcome?.kind === "skipped" && outcome.reason !== null) {
    lines2.push(`Org rules not updated: ${outcome.reason}. They update at the next session.`);
  }
  if (blocked) lines2.push("Org rules not updated: AGENTS.md is not saved as UTF-8. Save it as UTF-8 to receive updates.");
  const headText = await headFile(root, LOCK_PATH);
  const head = headText === null ? null : parseLock(headText);
  if (!quiet && lock.rules_version > (head?.rules_version ?? 0)) {
    const n = await changedFromHead(root, lock, head);
    if (n > 0) {
      lines2.push(
        `Org rules updated to v${lock.rules_version} (${n} files). Commit them, ideally in their own commit, or discard them; the next session syncs again.`
      );
    }
  }
  if (outcome?.kind === "deferred" && lock.rules_version < outcome.version) {
    lines2.push(`Org rules v${outcome.version} are already on ${outcome.branch}; pull (or merge ${outcome.branch}) to get them.`);
  }
  if (unshown && (revertedFiles.length > 0 || outcome?.kind === "skipped")) {
    await input2.beforeMark?.();
    if (!input2.expired?.()) await markShown(entry);
  }
  if (!quiet && (await writing() || await readWriteMark(dir) !== mark)) {
    const fromDisk = (l) => / is missing\. | was edited\. |^Org rules updated to /.test(l);
    return finish(lines2.filter((l) => !fromDisk(l)));
  }
  return finish(lines2);
}
var finish = (lines2) => lines2.length === 0 ? null : JSON.stringify({ systemMessage: lines2.join("\n") });

// src/commands/rules-session.ts
var SESSION_SYNC_INTERVAL_MS = 2 * 60 * 60 * 1e3;
function toSessionOutcome(out) {
  switch (out.kind) {
    case "guarded":
      return { kind: "skipped", reason: out.reason };
    case "failed":
      if (out.failure === "signed_out") return { kind: "skipped", reason: null };
      if (out.failure === "rate_limited") return { kind: "skipped", reason: "Granthia rate-limited the request" };
      if (out.failure === "not_published") return { kind: "current" };
      return { kind: "skipped", reason: "Granthia could not be reached" };
    case "paused":
      return { kind: "current" };
    case "deferred":
      return { kind: "deferred", version: out.version, branch: out.branch, reverted: out.reverted ?? [] };
    case "refused":
      return { kind: "skipped", reason: null };
    case "not_utf8":
      return { kind: "not_utf8" };
    case "partial":
      return { kind: "skipped", reason: `${out.path} changed while updating` };
    case "applied":
      return out.result.reverted.length > 0 ? { kind: "reverted", files: out.result.reverted.map((r) => r.path) } : { kind: "current" };
  }
}
var same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
async function run(cwd, deps) {
  const root = await repoRoot(cwd);
  if (!root) return;
  const dir = await gitDir(root);
  const diskText = await workingTreeView(root).read(LOCK_PATH);
  const previous = diskText === null ? null : parseLock(diskText);
  if (diskText === null && await headFile(root, LOCK_PATH) === null) {
    if (await readTreeEntry(dir)) {
      if (await reportCommittedState(root, deps.client, { allowForget: true, enabled: true }) === "forgotten") {
        await deleteTreeEntry(dir);
      }
    }
    return;
  }
  if (!previous) return;
  const now = deps.now().getTime();
  const held = await acquireSyncLock(dir, now);
  if (!held) return;
  let entry;
  try {
    const before = await readTreeEntry(dir);
    if (before && now - before.refreshed_at < SESSION_SYNC_INTERVAL_MS) return;
    entry = before ?? { schema: 1, git_dir: dir, enabled: true, refreshed_at: 0, outcome: null, shown: false };
    const out = await syncRepo(
      { root, previous, tools: previous.tools, declined: previous.declined, mode: "session", lock: held },
      deps
    );
    if (out.kind === "busy") return;
    if (out.kind === "refused") await appendLog(`org rules: refused ${out.source} path ${out.path}`);
    let outcome = toSessionOutcome(out);
    if ((out.kind === "guarded" || out.kind === "failed") && entry.outcome?.kind === "not_utf8" && !await agentsIsUtf8(root)) outcome = entry.outcome;
    const enabled = out.kind === "paused" ? false : out.kind === "failed" ? entry.enabled : true;
    const refreshed_at = outcome.kind === "skipped" || outcome.kind === "not_utf8" ? entry.refreshed_at : now;
    const fresh = outcome.kind === "reverted" || outcome.kind === "deferred" && (outcome.reverted?.length ?? 0) > 0;
    const news = fresh || !same(entry.outcome, outcome);
    entry = { ...entry, enabled, refreshed_at, outcome, ...news ? { shown: false } : {} };
    if (out.kind === "partial") {
      entry.part_way = { ...entry.part_way };
      for (const p of out.changed) entry.part_way[p] = await fileState(root, p);
    } else if (out.kind === "applied" || out.kind === "deferred") delete entry.part_way;
    if (news) await clearShown(dir);
    await writeTreeEntry(entry);
  } finally {
    await held.release();
  }
  await reportCommittedState(root, deps.client, { allowForget: false, enabled: entry.enabled });
}
async function rulesSessionSync(input2, deps) {
  if (input2.source !== null && input2.source !== "startup") return;
  try {
    await run(input2.cwd, deps);
  } catch (err) {
    await appendLog(`org rules session sync error: ${err.message}`).catch(() => void 0);
  }
}

// src/commands/rules.ts
var NOT_WRITTEN = "Nothing was written.";
var fail = (...lines2) => ({ lines: lines2, exit: 1 });
var ok = (...lines2) => ({ lines: lines2, exit: 0 });
var AGENTS_NOT_UTF8 = "Stopped: AGENTS.md is not saved as UTF-8, and changing it would damage its text. Save it as UTF-8, then try again.";
var NOT_A_REPO = fail("Not a git repository. Run this inside a repository.");
var NOT_SET_UP = fail("Org rules are not set up in this repo. Run granthiaai rules init.");
var MANAGED_NO_LOCK = fail(
  `Org rules content was found in this repo but ${LOCK_PATH} is missing. Restore it from git history, or run granthiaai rules remove first. ${NOT_WRITTEN}`
);
var BUSY = fail("Another org rules sync is running in this repo. Try again in a moment.");
var NOT_PUBLISHED = "Your organisation has not published any org rules yet; nothing was written.";
async function readLock(root) {
  const text = await workingTreeView(root).read(LOCK_PATH);
  return { present: text !== null, lock: text === null ? null : parseLock(text) };
}
async function hasManagedContent(root) {
  return (await findByShape(root)).length > 0;
}
async function chooseTools(root, raw, deps) {
  const detected = detectTools(await workingTreeView(root).tracked());
  let answer = raw;
  if (answer === void 0) {
    if (!deps.interactive) {
      if (detected.length === 0) {
        return fail(`No AI tool files found in this repo. Run: granthiaai rules init --tools <ids> (choose from ${SUPPORTED_TOOLS.join(", ")})`, NOT_WRITTEN);
      }
      const ids = detected.join(",");
      return fail(`Detected tools: ${ids}. Run: granthiaai rules init --tools ${ids}`, NOT_WRITTEN);
    }
    const proposed = detected.length > 0 ? detected : ["claude"];
    answer = (await deps.prompt(`Set up org rules for which tools? [${proposed.join(",")}]: `)).trim() || proposed.join(",");
  }
  const parsed = parseTools(answer);
  if (!parsed.ok) return fail(parsed.line);
  return { tools: parsed.tools, declined: detected.filter((t) => !parsed.tools.includes(t)) };
}
var isResult = (v) => "exit" in v;
var FAILURE_LINES = {
  signed_out: fail("You are signed out of Granthia. Run granthiaai login, then try again."),
  rate_limited: fail(`Granthia is rate-limiting requests; try again in a minute. ${NOT_WRITTEN}`),
  not_published: fail(NOT_PUBLISHED),
  unreachable: fail(`Could not reach Granthia. ${NOT_WRITTEN}`)
};
async function run2(r, deps) {
  const { root, mode, previous } = r;
  const out = await syncRepo({ root, previous, tools: r.tools, declined: r.declined, mode: "manual" }, deps);
  switch (out.kind) {
    case "guarded":
      return fail(`Org rules not updated: ${out.reason}. ${NOT_WRITTEN}`);
    case "busy":
      return BUSY;
    case "failed":
      return FAILURE_LINES[out.failure];
    case "paused":
      return mode === "init" ? fail("Org rules are paused for your organisation; nothing was written.") : await reported(root, deps, ok("Org rules are paused for your organisation; nothing was changed."), false);
    case "deferred":
      return ok(`Org rules v${out.version} are already on ${out.branch}; pull (or merge ${out.branch}) to get them. ${NOT_WRITTEN}`);
    case "refused": {
      const source = out.source === "bundle" ? "the bundle" : "the lock file";
      return fail(`Refused: ${source} names a path outside the allowed locations (${out.path}). ${NOT_WRITTEN}`);
    }
    case "not_utf8":
      return fail(AGENTS_NOT_UTF8, NOT_WRITTEN);
    case "partial":
      return fail(
        ...revertLines(out.reverted),
        `Org rules partly updated: ${out.path} changed while syncing and was skipped. Run granthiaai rules sync again.`
      );
    case "applied":
      break;
  }
  const { target, result } = out;
  const lines2 = revertLines(result.reverted);
  const files = result.changed.map((c) => `  ${c.path}${c.removed ? " (removed)" : ""}`);
  const v = target.rules_version;
  if (mode === "init") {
    lines2.push(`Org rules v${v} set up for ${toolNames(r.tools)}. Files written:`, ...files, "Commit these files.");
  } else if (result.changed.length === 0) {
    lines2.push(
      mode === "sync" ? `Org rules are up to date (v${v}). Nothing to do.` : `Org rules are already set up in this repo (v${v}). Nothing to do.`
    );
  } else if (previous && previous.rules_version !== v) {
    if (mode === "sync") lines2.push(`Org rules updated from v${previous.rules_version} to v${v}. Files changed:`, ...files, "Commit these files.");
    else lines2.push(`Org rules were already set up in this repo; updated from v${previous.rules_version} to v${v}. Commit the changed files.`);
  } else if (previous && (previous.tools.join(",") !== r.tools.join(",") || previous.declined.join(",") !== r.declined.join(","))) {
    lines2.push(`Org rules tools are now ${toolNames(r.tools)}. Files changed:`, ...files, "Commit these files.");
  } else {
    lines2.push(`Org rules v${v} restored. Files changed:`, ...files, "Commit these files.");
  }
  lines2.push(...await warnings(root, target, r.tools, result.agentsLinkWarning));
  return await reported(root, deps, ok(...lines2), true, mode);
}
var revertLines = (reverted) => reverted.map((c) => `Reverted a hand edit in ${c.path} (copy saved in ${c.copy}). Org rules change in the Granthia dashboard.`);
async function reported(root, deps, out, enabled, mode = "sync") {
  if (mode !== "init") await reportCommittedState(root, deps.client, { allowForget: false, enabled }).catch(() => "skipped");
  return out;
}
async function ignoreWarnings(root, managed) {
  const view = workingTreeView(root);
  const paths = [];
  for (const p of managed) if (await view.read(p) !== null) paths.push(p);
  paths.push(LOCK_PATH);
  return (await ignoredBy(root, paths)).map(
    (m) => `Warning: ${m.path} is ignored by git (${m.source}:${m.line}: ${m.pattern}), so it would not be committed. Narrow that rule so teammates receive the org rules.`
  );
}
async function warnings(root, target, tools, agentsLink) {
  const view = workingTreeView(root);
  const out = await ignoreWarnings(root, target.files.map((f) => f.path));
  if (agentsLink) out.push("AGENTS.md is a link to CLAUDE.md; make it a separate file so other tools can receive the org rules");
  if (tools.includes("codex") && await view.read("AGENTS.override.md") !== null) {
    out.push("Warning: AGENTS.override.md hides the org rules from Codex. Move its content into AGENTS.md or delete it.");
  }
  return out;
}
async function rulesInit(args, deps) {
  const root = await repoRoot(deps.cwd);
  if (!root) return NOT_A_REPO;
  if (args.tools !== void 0) {
    const parsed = parseTools(args.tools);
    if (!parsed.ok) return fail(parsed.line);
  }
  const { present, lock } = await readLock(root);
  if (lock) return run2({ root, mode: "init-existing", previous: lock, tools: lock.tools, declined: lock.declined }, deps);
  if (present || await hasManagedContent(root)) return MANAGED_NO_LOCK;
  const chosen = await chooseTools(root, args.tools, deps);
  if (isResult(chosen)) return chosen;
  return run2({ root, mode: "init", previous: null, ...chosen }, deps);
}
async function rulesSync(args, deps) {
  const root = await repoRoot(deps.cwd);
  if (!root) return NOT_A_REPO;
  const { lock } = await readLock(root);
  if (!lock) return NOT_SET_UP;
  let tools = [...lock.tools];
  let declined = [...lock.declined];
  for (const [raw, adding] of [
    [args.add, true],
    [args.remove, false]
  ]) {
    if (raw === void 0) continue;
    const parsed = parseTools(raw);
    if (!parsed.ok) return fail(parsed.line);
    for (const t of parsed.tools) {
      tools = adding ? [...tools, t] : tools.filter((x) => x !== t);
      declined = adding ? declined.filter((x) => x !== t) : [...declined, t];
    }
  }
  const order = (ts) => SUPPORTED_TOOLS.filter((t) => ts.includes(t));
  if (tools.length === 0) return fail(NO_TOOLS);
  return run2({ root, mode: "sync", previous: lock, tools: order(tools), declined: order(declined) }, deps);
}
var ORDER = ["tampered", "modified", "missing", "shadowed", "behind", "behind_format", "new_tool"];
async function rulesCheck(deps) {
  const root = await repoRoot(deps.cwd);
  if (!root) return NOT_A_REPO;
  const { lock } = await readLock(root);
  const report = (enabled) => reportCommittedState(root, deps.client, { allowForget: true, enabled }).catch(() => "skipped");
  if (!lock) {
    await report(true);
    return fail("Org rules are not set up in this repo. Fix: granthiaai rules init");
  }
  const latest = await deps.client.bundle(bundleTargets(lock.tools));
  if (latest.kind === "rate_limited") return fail("Granthia is rate-limiting requests; try again in a minute.");
  if (latest.kind === "ok" && !latest.bundle.enabled) {
    await report(false);
    return ok("Org rules are paused for your organisation; nothing to check.");
  }
  const findings = await localFindings(workingTreeView(root), lock);
  let skipped = null;
  if (latest.kind === "ok") {
    const at = await deps.client.bundle(bundleTargets(lock.tools), { version: lock.rules_version, format: lock.format_version });
    findings.push(...serverFindings(lock, at.kind === "ok" ? at.bundle : null, latest.bundle));
  } else {
    skipped = latest.kind === "signed_out" ? "signed out" : "offline";
  }
  findings.sort((a, b) => ORDER.indexOf(a.state) - ORDER.indexOf(b.state));
  const lines2 = findingLines(findings, lock);
  const managed = lock.files.filter((e) => !("skipped" in e)).map((e) => e.path);
  const out = [...lines2, ...await ignoreWarnings(root, managed)];
  out.push(lines2.length === 0 ? `Org rules are current (v${lock.rules_version}).` : `${lines2.length} org rules problem(s) found.`);
  if (skipped) out.push(`Skipped checks (${skipped}): behind, tampered.`);
  await report(true);
  return { lines: out, exit: lines2.length === 0 ? 0 : 1 };
}
var MANAGED_DIRS = [".claude/rules", ".grok/rules", ".agents/rules", ".cursor/rules", ".github/instructions"];
var MARKER = "<!-- granthiaai:org-rules ";
async function isFile(full) {
  return (await lstat4(full).catch(() => null))?.isFile() ?? false;
}
function afterFrontmatter(text) {
  const lines2 = text.split(/\r?\n/);
  if (lines2[0] !== "---") return lines2;
  const close = lines2.indexOf("---", 1);
  return close === -1 ? lines2 : lines2.slice(close + 1);
}
async function findByShape(root) {
  const found = [];
  const agents = await workingTreeView(root).read("AGENTS.md");
  if (agents !== null && findRegion(agents, null)) found.push("AGENTS.md");
  for (const dir of MANAGED_DIRS) {
    for (const name of (await readdir9(join21(root, dir)).catch(() => [])).sort()) {
      const path = `${dir}/${name}`;
      if (!name.startsWith("granthiaai-") || !await isFile(join21(root, path))) continue;
      try {
        await assertManagedPath(root, path);
      } catch {
        continue;
      }
      if (afterFrontmatter(await readFile20(join21(root, path), "utf-8")).slice(0, 5).some((l) => l.includes(MARKER))) found.push(path);
    }
  }
  return found;
}
async function regionNotUtf8(root) {
  if (await agentsIsUtf8(root)) return false;
  const bytes = await readFile20(join21(root, "AGENTS.md"));
  return findRegion(bytes.toString("utf-8"), null) !== null || bytes.includes(0) && bytes.toString("latin1").replaceAll("\0", "").includes(MARKER);
}
async function removeAll(root, paths, lock) {
  const changed = [];
  for (const path of paths) {
    const full = join21(root, path);
    if (path === "AGENTS.md") {
      const text = await workingTreeView(root).read(path);
      if (text === null) continue;
      const format = lock?.format_version.agents;
      const at = (lock && format !== void 0 ? findRegion(text, { version: lock.rules_version, format }) : null) ?? findRegion(text, null);
      if (!at) continue;
      const rest = removeRegion(text, at);
      if (rest.replace(/^\uFEFF/, "").trim() === "") {
        await unlink3(full);
        changed.push(`  ${path} (removed)`);
      } else {
        await writeFile14(full, rest);
        changed.push(`  ${path}`);
      }
      continue;
    }
    if (!await isFile(full)) continue;
    await unlink3(full);
    changed.push(`  ${path} (removed)`);
  }
  if (await isFile(join21(root, LOCK_PATH))) {
    await unlink3(join21(root, LOCK_PATH));
    changed.push(`  ${LOCK_PATH} (removed)`);
  }
  await rmdir(join21(root, ".granthiaai")).catch(() => void 0);
  return changed;
}
var REMOVED = (changed) => ["Org rules removed. Files changed:", ...changed, "Commit these changes."];
async function rulesRemove(args, deps) {
  const root = await repoRoot(deps.cwd);
  if (!root) return NOT_A_REPO;
  const { present, lock } = await readLock(root);
  if ((await lstat4(join21(root, ".granthiaai")).catch(() => null))?.isSymbolicLink()) {
    return fail(`Refused: the lock file names a path outside the allowed locations (${LOCK_PATH}). Nothing was removed.`);
  }
  if (lock) {
    const paths = lock.files.filter((e) => !("skipped" in e)).map((e) => e.path);
    for (const path of paths) {
      try {
        await assertManagedPath(root, path);
      } catch (err) {
        if (!(err instanceof UnsafePathError)) throw err;
        return fail(`Refused: the lock file names a path outside the allowed locations (${path}). Nothing was removed.`);
      }
    }
    if (paths.includes("AGENTS.md") && await regionNotUtf8(root)) return fail(AGENTS_NOT_UTF8, "Nothing was removed.");
    return ok(...REMOVED(await removeAll(root, paths, lock)));
  }
  const found = await findByShape(root);
  if (found.length === 0 && !present) return ok("No org rules content found in this repo. Nothing to remove.");
  if (found.includes("AGENTS.md") && await regionNotUtf8(root)) return fail(AGENTS_NOT_UTF8, "Nothing was removed.");
  const list = ["No lock file; found this Granthia-managed content:", ...[...found, ...present ? [LOCK_PATH] : []].map((p) => `  ${p}`)];
  if (!args.yes) {
    if (!deps.interactive) return fail(...list, "Run granthiaai rules remove --yes to remove it. Nothing was removed.");
    const answer = (await deps.prompt(`${list.join("\n")}
Remove it? [y/N]: `)).trim().toLowerCase();
    if (answer !== "y" && answer !== "yes") return fail("Nothing was removed.");
    return ok(...REMOVED(await removeAll(root, found, null)));
  }
  return ok(...list, ...REMOVED(await removeAll(root, found, null)));
}
async function readHookInput() {
  const fallback = { cwd: process.cwd(), source: null };
  if (process.stdin.isTTY) return fallback;
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  try {
    const v = JSON.parse(Buffer.concat(chunks).toString("utf-8"));
    return {
      cwd: typeof v.cwd === "string" && v.cwd !== "" ? v.cwd : fallback.cwd,
      source: typeof v.source === "string" ? v.source : null
    };
  } catch {
    return fallback;
  }
}
var NOTICE_BUDGET_MS = 1500;
async function noticeLine(cwd, budgetMs = NOTICE_BUDGET_MS, notice = rulesNotice) {
  let timer;
  let expired = false;
  const late = new Promise((resolve2) => {
    timer = setTimeout(() => {
      expired = true;
      resolve2(null);
    }, budgetMs);
  });
  try {
    return await Promise.race([notice({ cwd, expired: () => expired }).catch(() => null), late]);
  } finally {
    clearTimeout(timer);
  }
}
function flag(argv, name) {
  const i = argv.indexOf(name);
  return i === -1 ? void 0 : argv[i + 1] ?? "";
}
async function rulesCommand(argv) {
  const deps = {
    cwd: process.cwd(),
    client: createRulesClient({ fetch, now: Date.now }),
    interactive: Boolean(process.stdin.isTTY && process.stdout.isTTY),
    prompt: async (question) => {
      const rl = createInterface({ input: process.stdin, output: process.stdout });
      try {
        return await rl.question(question);
      } finally {
        rl.close();
      }
    },
    now: () => /* @__PURE__ */ new Date()
  };
  let result;
  switch (argv[0]) {
    case "init": {
      const tools = flag(argv, "--tools");
      result = await rulesInit(tools === void 0 ? {} : { tools }, deps);
      break;
    }
    case "sync": {
      if (argv.includes("--session")) {
        await rulesSessionSync(await readHookInput().catch(() => ({ cwd: process.cwd(), source: null })), {
          client: deps.client,
          now: deps.now
        });
        process.exitCode = 0;
        return;
      }
      const add = flag(argv, "--add");
      const remove = flag(argv, "--remove");
      result = await rulesSync({ ...add === void 0 ? {} : { add }, ...remove === void 0 ? {} : { remove } }, deps);
      break;
    }
    case "check":
      if (argv.includes("--notice")) {
        const line = await readHookInput().then((h) => noticeLine(h.cwd)).catch(() => null);
        if (line) process.stdout.write(`${line}
`);
        process.exitCode = 0;
        return;
      }
      result = await rulesCheck(deps);
      break;
    case "remove":
      result = await rulesRemove({ yes: argv.includes("--yes") }, deps);
      break;
    default:
      result = fail("Usage: granthiaai rules <init|sync|check|remove>");
  }
  for (const line of result.lines) console.log(line);
  process.exitCode = result.exit;
}

// src/help.ts
var USAGE = `Granthia CLI

Usage:
  granthiaai login    Authorize background sync (opens the browser; --headless for device flow)
  granthiaai logout   Remove cached credentials
  granthiaai status   Show login state, engine URL, and last sync
  granthiaai sync     Sync sessions (Stop hook = targeted; manual = full scan)
  granthiaai purge    Delete captures that were set aside as undeliverable
  granthiaai rules   Org rules: init, sync, check, remove
  granthiaai update   Update Granthia and its Node now (--channel, --rollback-node)

Run granthiaai <command> --help for one command.`;
var TOOLS = `Tool ids: ${ORG_RULES_TOOLS.join(", ")}.`;
var HELP = /* @__PURE__ */ new Map([
  [
    "login",
    `Usage: granthiaai login [--headless]

Sign in to Granthia in the browser. Background sync and search then use that account.

Options:
  --headless   Print a link and a code to open on any device, for a machine without a browser`
  ],
  [
    "logout",
    `Usage: granthiaai logout

Sign out on this machine. Background sync stops until you sign in again.`
  ],
  [
    "status",
    `Usage: granthiaai status

Show the version, the signed-in account, the addresses in use, the last sync and what is waiting to be sent.`
  ],
  [
    "sync",
    `Usage: granthiaai sync

Send every conversation on this machine that has not been sent yet. In Claude Code this happens by itself.`
  ],
  [
    "purge",
    `Usage: granthiaai purge

Delete the unsent copies of conversations that were set aside, because they could not be sent or their
project is excluded from sync. It does not ask first. Conversations still waiting to be sent are kept.`
  ],
  [
    "rules",
    `Usage: granthiaai rules <init|sync|check|remove>

Your organisation's rules for AI coding tools, in the current git repository.

  granthiaai rules init     Set them up
  granthiaai rules sync     Update them to the latest published version, or change the tools
  granthiaai rules check    Compare them with the published version
  granthiaai rules remove   Remove them

Run granthiaai rules <command> --help for its options.`
  ],
  [
    "rules init",
    `Usage: granthiaai rules init [--tools <ids>]

Write your organisation's published rules into this repository. Commit the files it lists.

Options:
  --tools <ids>   The AI tools to write them for, separated by commas. Without it you are asked.

${TOOLS}`
  ],
  [
    "rules sync",
    `Usage: granthiaai rules sync [--add <ids>] [--remove <ids>]

Bring this repository's rules to the latest published version and repair changed or missing files.
Commit the files it lists.

Options:
  --add <ids>      Also write the rules for these AI tools, separated by commas
  --remove <ids>   Stop writing them for these AI tools

${TOOLS}`
  ],
  [
    "rules check",
    `Usage: granthiaai rules check

List every way this repository's rules differ from the published version, without changing a file.
Exits with 1 when it finds any and 0 when it finds none.

While signed out or offline it cannot compare with the published version: it checks only for changed or
missing files, says which checks it skipped, and can still exit with 0. It also exits with 0 while your
organisation's rules are paused.`
  ],
  [
    "rules remove",
    `Usage: granthiaai rules remove [--yes]

Remove Granthia's rules from this repository at once, without asking. Your own text in AGENTS.md is kept.
Only when the lock file (.granthiaai/rules.lock.json) is missing or unreadable does it list what it found
and ask first.

Options:
  --yes   Do not ask in that case either`
  ],
  [
    "update",
    `Usage: granthiaai update [--channel <name>] [--rollback-node]

Update Granthia and the Node it runs on now. This also happens by itself about once a day.

Options:
  --channel <name>   Follow the stable or the beta channel from now on
  --rollback-node    Go back to the previous Node, and do not install the current one again`
  ]
]);
function helpFor(args) {
  const [command = "", ...rest] = args;
  if (command === "help") return about(rest);
  if (!HELP.has(command)) return null;
  const asks = rest.some((a) => a === "--help" || a === "-h") || rest[0] === "help" || command === "rules" && rest[1] === "help";
  return asks ? about(args) : null;
}
var about = ([command = "", sub = ""]) => HELP.get(`${command} ${sub}`) ?? HELP.get(command) ?? USAGE;

// src/index.ts
async function readHookPayload() {
  if (process.stdin.isTTY) return null;
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf-8").trim();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
async function main() {
  const command = process.argv[2];
  const help = helpFor(process.argv.slice(2));
  if (help !== null) {
    console.log(help);
    return;
  }
  await maybeStartBackgroundUpdate(command);
  switch (command) {
    // Prints only the version: the updater's smoke test runs it with a new runtime.
    case "--version":
      console.log(CLIENT_VERSION);
      return;
    case "update":
      await updateCommand(process.argv.slice(3));
      return;
    case "login":
      await loginCommand({ headless: process.argv.includes("--headless") });
      return;
    // Not in USAGE: it is a hook-driven migration step, not something to run by hand. It
    // puts the pinned runtime in place on installs that already work on a system node, so
    // that when the hooks are switched to it those installs do not update into a broken
    // state - auto-update is on by design (hooks/enable-autoupdate.mjs), so they would
    // otherwise be carried across through no action of their own.
    case "provision-runtime": {
      await provisionRuntime();
      await migrateToSharedInstall();
      return;
    }
    // Not in USAGE: the synchronous SessionStart hook that warns a signed-out machine (GIA-67).
    // It owns its output contract and swallows its own failures, so it can never be the reason a
    // session start shows a hook error.
    case "session-notice":
      await sessionNoticeCommand();
      return;
    // Not in USAGE: Claude Code runs it as the plugin MCP server's headersHelper so search
    // reuses this CLI's sign-in. It always prints a JSON object and never fails (auth-header.ts).
    case "auth-header":
      await authHeaderCommand();
      return;
    case "logout":
      await logoutCommand();
      return;
    case "status":
      await statusCommand();
      return;
    case "purge":
      await purgeCommand();
      return;
    case "rules":
      await rulesCommand(process.argv.slice(3));
      return;
    case "sync": {
      if (process.argv.includes("--scheduled")) {
        await runScheduledScan();
        await migrateToSharedInstall();
        return;
      }
      try {
        await runSync(await readHookPayload());
      } catch (err) {
        await appendLog(`sync error: ${err.message}`);
      }
      return;
    }
    case void 0:
    case "--help":
    case "-h":
      console.log(USAGE);
      return;
    // Fails, so a script or CI job that needs a command from a newer client does not pass by
    // printing the usage. 1, not 2: Claude Code reads a hook's 2 as "block".
    default:
      console.error(`Unknown command "${command}".`);
      console.error(USAGE);
      process.exitCode = 1;
      return;
  }
}
for (const stream of [process.stdout, process.stderr]) {
  stream.on("error", (err) => {
    if (err.code !== "EPIPE") throw err;
  });
}
main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
