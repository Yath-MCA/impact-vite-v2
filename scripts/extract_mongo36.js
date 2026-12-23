/**
 * MongoDB 3.6 ES5-compatible key & count extractor.
 * Run on Windows CMD (write output outside C:\Program Files!):
 *   "C:\Program Files\MongoDB\Server\3.6\bin\mongo.exe" "mongodb://localhost:27017/xmleditor" --quiet scripts\extract_mongo36.js > C:\Users\9104228\Downloads\all_collections_details.json
 */
var SAMPLE_LIMIT = 1000; // Set to 0 to scan every document

function collectKeys(obj, prefix, keyMap) {
  if (!obj || typeof obj !== 'object' || obj instanceof Array || obj instanceof Date) {
    return;
  }
  for (var k in obj) {
    if (!obj.hasOwnProperty(k)) continue;
    var v = obj[k];
    var path = prefix ? prefix + '.' + k : k;
    if (
      v &&
      typeof v === 'object' &&
      !(v instanceof Array) &&
      !(v instanceof Date) &&
      !v._bsontype &&
      !(v instanceof ObjectId) &&
      !(v instanceof NumberLong)
    ) {
      collectKeys(v, path, keyMap);
    } else {
      keyMap[path] = true;
    }
  }
}

var out = {};
var names = db.getCollectionNames().sort();

for (var i = 0; i < names.length; i++) {
  var name = names[i];
  var coll = db.getCollection(name);
  var keyMap = {};
  var cursor = SAMPLE_LIMIT > 0 ? coll.find({}).limit(SAMPLE_LIMIT) : coll.find({});

  cursor.forEach(function (doc) {
    collectKeys(doc, '', keyMap);
  });

  var cols = [];
  for (var col in keyMap) {
    if (keyMap.hasOwnProperty(col)) cols.push(col);
  }
  cols.sort();

  out[name] = {
    count: coll.count(),
    columns: cols
  };
}

print(JSON.stringify(out, null, 2));
