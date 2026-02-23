const fs = require('fs');

// Read and print the contents of file.txt (UTF-8)
fs.readFile('file.txt', 'utf8', function (err, data) {
	if (err) {
		console.error('Error reading file:', err.message);
		process.exitCode = 1;
		return;
	}
	console.log('file.txt contents:\n' + data);
});