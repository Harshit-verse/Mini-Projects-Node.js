import readline from 'readline';
import fs from 'fs';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const fileCreation = () => {
    rl.question("Enter Your File Name: ", (fileName) => {
        rl.question("Enter Your Content: ", (content) => {
            fs.writeFile(`${fileName}.txt`, content, (err) => {
                if (err) {
                    console.log("Error:", err);
                } else {
                    console.log(`File "${fileName}.txt" created successfully!`);
                }
                rl.close();
            });
        });
    });   
};

fileCreation();