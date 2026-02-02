#!/usr/bin/env node
const { execSync } = require('child_process');

let input = '';

process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => input += chunk);
process.stdin.on('end', () => {
  const jsonStart = input.indexOf('[');
  const jsonStr = jsonStart >= 0 ? input.slice(jsonStart) : input;
  const data = JSON.parse(jsonStr);

  if (!data.length) {
    console.log('No data');
    return;
  }

  function parseTimestamp(ts) {
    const year = ts.slice(0, 4);
    const month = ts.slice(4, 6);
    const day = ts.slice(6, 8);
    const hour = ts.slice(9, 11);
    const min = ts.slice(11, 13);
    const sec = ts.slice(13, 15);
    return new Date(`${year}-${month}-${day}T${hour}:${min}:${sec}Z`);
  }

  function formatDate(date) {
    const month = date.toLocaleString('en-US', { month: 'numeric', timeZone: 'America/Denver' });
    const day = date.toLocaleString('en-US', { day: 'numeric', timeZone: 'America/Denver' });
    const year = date.toLocaleString('en-US', { year: 'numeric', timeZone: 'America/Denver' });
    return `${month}/${day}/${year}`;
  }

  function formatDuration(ms) {
    const hours = ms / 3600000;
    return hours.toFixed(2);
  }

  const rows = ['Date\tDuration\tDescription'];

  for (const entry of data) {
    if (!entry.end) continue;

    const start = parseTimestamp(entry.start);
    const end = parseTimestamp(entry.end);
    const duration = end - start;
    const description = entry.annotation || entry.tags?.join(', ') || '';

    rows.push(`${formatDate(start)}\t${formatDuration(duration)}\t${description}`);
  }

  const output = rows.join('\n');

  try {
    execSync('clip.exe', { input: output });
    console.log(`Copied ${data.filter(e => e.end).length} entries to clipboard`);
  } catch (e) {
    console.log(output);
  }
});
