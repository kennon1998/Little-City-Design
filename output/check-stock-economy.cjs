const fs=require('fs'),cp=require('child_process'),assert=require('assert');
const repo='C:/Users/kenno/OneDrive/Desktop/cLAUDEEEE/LittleCity/BigCity';
const p='Assets/GasStation/Resources/Tickets/ticket-catalog.json';
const before=JSON.parse(cp.execFileSync('git',['show','HEAD:'+p],{cwd:repo}));
const after=JSON.parse(fs.readFileSync(repo+'/'+p));
function clean(x){if(Array.isArray(x))return x.map(clean);if(x&&typeof x==='object'){let out={};for(const [k,v] of Object.entries(x)){if(['unlock_rep','rep','rep_per_settled_ticket','perk_unlock_rep','collector_rep_per_settled_ticket','perk_selection'].includes(k))continue;out[k]=clean(v);}return out;}return x;}
assert.deepStrictEqual(clean(before),clean(after));
console.log('PASS: all non-reputation catalog values unchanged, including prices, payouts, odds, rebates and artwork references.');
const logic='Assets/GasStation/Scripts/Game/TicketLogic.cs';
assert.strictEqual(cp.execFileSync('git',['show','HEAD:'+logic],{cwd:repo}).toString().split('public static class TicketGenerator')[1].replace(/\r/g,''), fs.readFileSync(repo+'/'+logic,'utf8').split('public static class TicketGenerator')[1].replace(/\r/g,''));
console.log('PASS: ticket generator and payout evaluation unchanged.');
