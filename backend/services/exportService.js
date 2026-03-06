const XLSX = require('xlsx');
const { createObjectCsvStringifier } = require('csv-writer');

const exportToXLSX = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Generations");
  const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  return buffer;
};

const exportToCSV = async (data) => {
  if (data.length === 0) return "";
  const csvStringifier = createObjectCsvStringifier({
    header: Object.keys(data[0]).map(k => ({ id: k, title: k }))
  });
  return csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(data);
};

module.exports = { exportToXLSX, exportToCSV };
