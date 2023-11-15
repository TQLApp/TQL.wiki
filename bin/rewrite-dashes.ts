import * as fs from 'fs';
import * as path from 'path';
import { argv } from 'process';
import yargs from 'yargs/yargs';

// Function to replace dashes with spaces in file names
function renameFiles(directory: string, { mode }: { mode: string }) {
  fs.readdir(directory, (err, files) => {
    if (err) {
      console.error('Error reading the directory:', err);
      return;
    }

    files.forEach(file => {
      if (/.md$/.test(file)) {
        const newFileName = mode === 'remove' ? file.replace(/-/g, ' ') : file.replace(/ /g, '-');

        if (file !== newFileName) {
          fs.rename(path.join(directory, file), path.join(directory, newFileName), err => {
            if (err) {
              console.error('Error renaming file:', err);
            } else {
              console.log(`Renamed ${file} to ${newFileName}`);
            }
          });
        }
      }
    });
  });
}

const args = yargs(process.argv.slice(2)).option('mode', { type: 'string' }).demandOption(['mode']).parseSync();

renameFiles('..', args);
