#!/usr/bin/env node
const Table = require('cli-table3');

let input = '';

process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => input += chunk);
process.stdin.on('end', () => {
  // Timewarrior sends config lines before JSON when run as extension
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

  function formatDate(date) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Denver' });
  }

  function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'America/Denver'
    }).toLowerCase().replace(' ', '');
  }

  function formatTimeRange(start, end) {
    return `${formatTime(start)} - ${formatTime(end)}`;
  }

  const table = new Table({
    head: ['What', 'Date', 'Time', 'Duration', 'Annotation'],
    colWidths: [12, 12, 24, 10, 44]
  });

  let totalMs = 0;

  for (const entry of data) {
    if (!entry.end) continue; // skip active timers

    const start = parseTimestamp(entry.start);
    const end = parseTimestamp(entry.end);
    const duration = end - start;
    totalMs += duration;

    const what = `@${entry.id}` + (entry.tags?.[0] ? ` ${entry.tags[0]}` : '');
    table.push([
      what,
      formatDate(start),
      formatTimeRange(start, end),
      formatDuration(duration),
      entry.annotation || ''
    ]);
  }

  console.log(table.toString());
  console.log(`\nTotal: ${formatDuration(totalMs)}`);
});
