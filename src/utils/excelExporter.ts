import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

interface ParsedRow {
  page: number;
  text: string;
}

export function exportToExcel(data: ParsedRow[], filename: string) {
  const rows = data.map((row, index) => ({
    "#": index + 1,
    "Page No": row.page,
    "Extracted Text": row.text,
  }));

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(rows);

  worksheet["!cols"] = [
    { wch: 5 },
    { wch: 10 },
    { wch: 100 },
  ];

  XLSX.utils.book_append_sheet(workbook, worksheet, "PDF Data");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(blob, `${filename}.xlsx`);
}