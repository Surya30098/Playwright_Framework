import * as fs from 'fs';
import * as path from 'path';
import * as csv from 'csv-parse/sync';

export class CsvHelper {
    private csvFilePath: string;
    private data: any[];

    constructor(testFileName: string) {
        // Use 'contains' logic to find the testdata file
        const testBaseName = path.basename(testFileName).replace('.spec', '').toLowerCase();
        // Support both testData and testdata folder names
        let testdataDir = path.resolve(__dirname, '../testdata');
        if (!fs.existsSync(testdataDir)) {
            testdataDir = path.resolve(__dirname, '../testData');
        }
        const files = fs.readdirSync(testdataDir);
        // Case-insensitive match for CSV file
        const csvFiles = files.filter(f => f.toLowerCase().endsWith('.csv'));
        let csvFile = csvFiles.find(f => f.toLowerCase().includes(testBaseName));
        if (!csvFile && csvFiles.length === 1) {
            csvFile = csvFiles[0]; 
        }
        if (!csvFile) {
            throw new Error(`No matching CSV file found for test: ${testFileName}`);
        }
        this.csvFilePath = path.join(testdataDir, csvFile);
        this.data = this.readCsv();
    }

    private readCsv(): any[] {
        if (!fs.existsSync(this.csvFilePath)) {
            throw new Error(`CSV file not found: ${this.csvFilePath}`);
        }
        const fileContent = fs.readFileSync(this.csvFilePath, 'utf-8');
        return csv.parse(fileContent, {
            columns: true,
            skip_empty_lines: true
        });
    }

    public getTestDataById(testcaseId: string): any {
        const id = testcaseId.split(' ')[0];
        return this.data.find(row => row.testcaseId === id);
    }

    public getAllTestData(): any[] {
        return this.data;
    }
}
