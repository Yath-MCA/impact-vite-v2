/**
 * MongoDB 3.6 ES5-compatible Aggregated MAU CSV Exporter
 * Run on Windows CMD:
 *   "C:\Program Files\MongoDB\Server\3.6\bin\mongo.exe" "mongodb://localhost:27017/xmleditor" --quiet scripts\export_mau_aggregate.js > C:\Users\9104228\Downloads\mau_aggregated.csv
 */

function escapeCsv(val) {
  if (val === null || val === undefined || val === '') {
    return 'UNASSIGNED';
  }
  var str = String(val);
  if (str.indexOf('"') !== -1 || str.indexOf(',') !== -1 || str.indexOf('\n') !== -1 || str.indexOf('\r') !== -1) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

print('month,client,rolename,uniqueUsers,totalSessions');

var pipeline = [
  {
    $match: {
      session_start_time_iso: { $type: 9 },
      username: { $ne: null }
    }
  },
  {
    $group: {
      _id: {
        month: { $dateToString: { format: '%Y-%m', date: '$session_start_time_iso' } },
        client: '$client',
        rolename: '$rolename'
      },
      uniqueUserSet: { $addToSet: '$username' },
      totalSessions: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      month: '$_id.month',
      client: '$_id.client',
      rolename: '$_id.rolename',
      uniqueUsers: { $size: '$uniqueUserSet' },
      totalSessions: 1
    }
  },
  {
    $sort: { month: 1, client: 1, rolename: 1 }
  }
];

var cursor = db.getCollection('rlinksharing').aggregate(pipeline, { allowDiskUse: true });

cursor.forEach(function (doc) {
  var row = [
    escapeCsv(doc.month),
    escapeCsv(doc.client),
    escapeCsv(doc.rolename),
    doc.uniqueUsers,
    doc.totalSessions
  ];
  print(row.join(','));
});
