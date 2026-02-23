const fs = require("fs-extra");
const path = require("path");


const pdfFile = path.join(__dirname, "dummy.pdf");


const pdfFolder = path.join(__dirname, "storepdf");


const credentials = {
  email: "ankit@gmail.com",
  password: "123456",
};

async function savePdf() {
  if (!(await fs.pathExists(pdfFile))) {
    console.log("dummy.pdf not found. Please add dummy.pdf in the project folder.");
    return;
  }

  const pdfName = path.basename(pdfFile);
  await fs.ensureDir(pdfFolder);
  const pathToSave = path.join(pdfFolder, pdfName);
  await fs.copy(pdfFile, pathToSave);

  console.log("PDF stored in storepdf folder.");
  console.log("Successfully uploaded.");
}

savePdf();
