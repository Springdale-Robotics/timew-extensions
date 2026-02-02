#!/usr/bin/env node
const Table = require('cli-table3');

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

  function formatDuration(ms) {
    const totalMins = Math.floor(ms / 60000);
    const hours = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    return `${hours}h ${mins.toString().padStart(2, '0')}m`;
  }

  function formatDateTime(start, end) {
    const date = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Denver' });
    const startTime = start.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'America/Denver'
    }).toLowerCase().replace(' ', '');
    const endTime = end.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'America/Denver'
    }).toLowerCase().replace(' ', '');
    return `${date} ${startTime}-${endTime}`;
  }

  const table = new Table({
    head: ['When', 'Duration', 'Annotation'],
    colWidths: [28, 10, 50]
  });

  let totalMs = 0;

  for (const entry of data) {
    if (!entry.end) continue;

    const start = parseTimestamp(entry.start);
    const end = parseTimestamp(entry.end);
    const duration = end - start;
    totalMs += duration;

    table.push([
      formatDateTime(start, end),
      formatDuration(duration),
      entry.annotation || entry.tags?.join(', ') || ''
    ]);
  }

  console.log(table.toString());
  console.log(`\nTotal: ${formatDuration(totalMs)}`);
});
