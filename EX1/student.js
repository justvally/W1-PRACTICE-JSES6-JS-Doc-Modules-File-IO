import fs from "fs";

const filePath = "./hello.txt";

// Write asynchronously
fs.writeFile(filePath, "Hello Async Node.js!", (err) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log("File written!");

    // Read asynchronously
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            console.error(err);
            return;
        }

        console.log("File content:", data);
    });
});