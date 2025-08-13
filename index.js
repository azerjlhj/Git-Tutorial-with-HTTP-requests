import express from "express";
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`Server started on port ${port}.`)
});

// This is a scrap website ONLY for the purposes of learning

/* 

Steps I took to commit this with Git: 

1.) Type "git init" (on GitBash, the same with the subsequent steps)
2.) Type "touch .gitignore"
3.) Afterwards - and most importantly - type 'echo -e "node_modules/\npackage-lock.json" > .gitignore'
4.) Type "git add ." To double check how many files that will be committed, just type "git status".
5.) Type "git commit -m 'progress description' " (PLEASE describe the changes as specific as possible, for documentation purposes)

Side note: 
If you encounter the warning that "LF will be replaced by CRLF the next time Git touches it,"
all you got to do is type "git config --global core.autocrlf input" and then type "git add . " afterwards.

*/
