// This script creates a minified bookmarklet from the standalone version
const fs = require('fs');
const path = require('path');

const standaloneCode = fs.readFileSync(path.join(__dirname, 'unanet-summarizer-standalone.js'), 'utf8');

// Basic minification (remove comments, extra whitespace, newlines)
const minified = standaloneCode
    .replace(/\/\/.*/g, '') // Remove single-line comments
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/\s*([{}();,:])\s*/g, '$1') // Remove spaces around operators
    .replace(/\s*=\s*/g, '=') // Remove spaces around equals
    .trim();

// Create the bookmarklet
const bookmarklet = `javascript:${encodeURIComponent(minified)}`;

console.log('Bookmarklet size:', bookmarklet.length, 'characters');
console.log('\nBookmarklet code:\n');
console.log(bookmarklet);

// Save to file for reference
fs.writeFileSync(path.join(__dirname, 'bookmarklet-code.txt'), bookmarklet);
console.log('\nSaved to bookmarklet-code.txt');
