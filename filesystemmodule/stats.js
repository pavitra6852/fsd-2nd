const fs = require('fs');

// fs.stat('notes.txt', (err, stats) => {
//     if (err) {
//         console.error(err);
//         return;
//     }
//     console.log("information about[notes.txt]", stats)
//     console.log("size of file:", stats.size , "bytes");
//     console.log("created:", stats.birthtime.toISOString().split('T'));
//     console.log("modified:", stats.mtime.toISOString().split('T'));

// });

fs.stat('notes.txt', (err, stats) => {
    if(err){
        console.log(err);
        return
    }
    console.log(stats.size);
})