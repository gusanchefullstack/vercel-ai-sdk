// import { openai } from "./config.js";

// const content = "Gustavo Sanchez is a great AI software engineer"

// async function main() {
//     const embedding = await openai.embeddings.create({
//         model: "text-embedding-3-small",
//         input: content
//     })

//     console.log(embedding.data[0].embedding)
// } 

import {ingestDocuments} from "./upsertDocuments.js"

async function main(){
  await ingestDocuments()
}


main()
