 // FS termed as File System is in inbuild package in node, which is used to create, delete, copy, 
// or over write files in backend..

const fs = require('fs');
// // The fs variable as now all the power and functionality of fs (file system)

// // To create a file
fs.writeFile("newFile.txt" , "This is a file created by fs.writeFile",
    (error)=>{
if(error){
    console.log(error)
}else{
    console.log("File Created!")
}
    }
)

// // To Add in existing file
fs.appendFile("newFile.txt" , "New Data Here",
    (error)=>{
if(error){
    console.log(error)
}else{
    console.log(" Data Appended Succesfully!")
}
    }
)

// // To Rename a existing file
fs.rename("newFile.txt", "renamedFile.txt",
    (error)=>{
        if(error){
            console.log(error)
        }else{
            console.log("File Renamed SucessFully!")
        }
    }
)

// // To Copy file data and save it into a new one
fs.copyFile("renamedFile.txt", "./copyfile.txt",
    (error)=>{
        if(error){
            console.log(error)
        }else{
            console.log("File Data Copied and Saved in new One!")
        }
    }
)

// To delete a created File
fs.unlink("renamedFile.txt", (err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("File Deleted")
    }
})

// To delete a folder or directory
fs.rmdir("./folderName",(err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("Folder Deleted")
    }
})

// But this method will only be used if the folder is empty
// To delete a folder with content in it :
fs.rm("./folderName", {recursive:true}, (err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("Directory Deleted")
    }
})