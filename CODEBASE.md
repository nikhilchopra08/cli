# Project Context

## File: .context-engine.json

### .context-engine (lines 1-3)
```json
{
  "apiKey": "AIzaSyCA-9KHo4A6tzyEP2zKyObiDciUUqtT0hg"
}
```

## File: .context-engine/manifest.json

### .context-engine.manifest (lines 1-54)
```json
{
  "files": {
    "index.ts": "30dc1c8733140d067c74eedf5f32fe87",
    "scripts/eval.ts": "44236df5b542f409eb0ed31344e6b6df",
    "scratch/listModels.ts": "33126e914baec1c24d5c7808f800664f",
    "scratch/testChunker.ts": "26de7825bac766a60da229728396f07b",
    "scratch/testClass.ts": "6b0e051ab7d1cbc19e9dc92a64173f33",
    "scratch/testGrammars.ts": "06e4271974b0327ebc16db1c3305bd98",
    "scratch/testHNSW.ts": "a83a1d81c01b3a6551fac885aa42bc7b",
    "scratch/testProject.ts": "c2631574159aaf460818b33deb31623d",
    "scratch/testWalker.ts": "300d2cb9e77750d901dd1d1e584e7dcd",
    "src/types.ts": "2696b1f52eb6e644c42952780450dfe9",
    "src/cli/index.ts": "107b365368c59ca1ccb1ab8a03add074",
    "src/embeddings/geminiClient.ts": "8434d136ca76b9acf0f539095c6ebd65",
    "src/embeddings/hnswIndex.ts": "87c87ecab9ceb55e350c93304d32ecf7",
    "src/generator/fileGenerator.ts": "966cc6cdea5dbfbe5815edd4745527c2",
    "src/git/gitContext.ts": "674510e4806999c712977b0a60e66efd",
    "context-engine-vscode/src/extension.ts": "c0f279ea442d488b79cca508161af3fb",
    "src/graph/edgeResolver.ts": "e30b09eb44e8cc6c671e022f34e4e9bf",
    "src/graph/graphStore.ts": "12e464ca560ffc714e68748ca34cda80",
    "src/graph/symbolTable.ts": "84d6bd3b7b662523dc25a244a69055b6",
    "src/graph/traversal.ts": "ddab6c9e669e7ab0e893298d4ef096fe",
    "src/retrieval/assembler.ts": "7144cf1e85e094aade79d4876d7a4aba",
    "src/retrieval/queryEngine.ts": "cc0a0bbe30b8c5504c2841e452dcb81a",
    "src/retrieval/scorer.ts": "d5c6419d0268222afeb79037f0e31765",
    "src/utils/configLoader.ts": "10b56ffa51feac7ca0c5f96e5851f521",
    "src/utils/hasher.ts": "fc78eb8bcaeb9d8a02945a5575bcd6f2",
    "src/utils/logger.ts": "d41d8cd98f00b204e9800998ecf8427e",
    "src/utils/tokenCounter.ts": "9dbaa12dc3922d9c4753392f6fade417",
    "src/walker/fileWalker.ts": "233ad9ba98fd5a0f24612aa4af28431a",
    "src/walker/languageDetector.ts": "3ec1e3569570f63d763c5852a072ab38",
    "src/parser/chunker.ts": "1ae1a7c3c869a80ec77e0e4df16ec193",
    "src/parser/symbolExtractor.ts": "70ba2d19675da255d55c7cc8a90d93f1",
    "src/cli/commands/generate.ts": "03c5a5783fc10cf778297a1cd9773cb2",
    "src/cli/commands/index.ts": "cd9b1c7050148c5eb6dcb601ba8229fc",
    "src/cli/commands/viz.ts": "6d75c4e0fbf44430d0fd27e56a017b49",
    "src/cli/commands/watch.ts": "077db70ab5a33b90a345d35c5076e0f6",
    "context-engine-vscode/src/commands/generateContext.ts": "24b20d9a5e781f4585b70e5b8d3f7adb",
    "context-engine-vscode/src/commands/indexProject.ts": "1033d6eedde15e6fbd80eacc87f352a6",
    "context-engine-vscode/src/commands/queryContext.ts": "cf159c1d6ecfe2b892ab1efae587ba9c",
    "src/generator/sections/dataFlows.ts": "d41d8cd98f00b204e9800998ecf8427e",
    "src/generator/sections/entryPoints.ts": "d41d8cd98f00b204e9800998ecf8427e",
    "src/generator/sections/moduleRegistry.ts": "d41d8cd98f00b204e9800998ecf8427e",
    "src/generator/sections/projectStructure.ts": "d41d8cd98f00b204e9800998ecf8427e",
    "src/generator/sections/recentChanges.ts": "d41d8cd98f00b204e9800998ecf8427e",
    "src/generator/sections/symbolGraph.ts": "d41d8cd98f00b204e9800998ecf8427e",
    "context-engine-vscode/src/engine/installer.ts": "9037aea389a94d95f014cb9d19559b64",
    "context-engine-vscode/src/engine/runner.ts": "08b5860218d5352488128e30301c6db3",
    "context-engine-vscode/src/providers/contextPanel.ts": "5666b4e16f8a3ad2f953014310476f08",
    "context-engine-vscode/src/providers/statusBar.ts": "1e78c7954cc57e28c71b58348a1d70d9",
    "src/parser/languages/python.ts": "6f12b81572944b76dfe8ea6083fe5525",
    "src/parser/languages/typescript.ts": "33bfc2f421108991250ac13340b891c0"
  }
}
```

## File: .context-engine/vectors_meta.json

### .context-engine.vectors_meta (lines 1-392)
```json
{
  "labels": {
    "0": "ae754a8e6759ef456acca8e0153f2c1d",
    "1": "0de9f01dd6b1035d3417c2bbe581de8d",
    "2": "64ff18e4b440f142cad123ef890486fd",
    "3": "fc02abd7e590df79daa990e7e562ec9a",
    "4": "e50f31d507fe2b6c37ce843a3adf2cb0",
    "5": "88f2fc933ddbdc97b6bcefef2ded4dad",
    "6": "4bc11b2b4d8e387755ae12e40671183e",
    "7": "becf87b200cc33c2d49b2e9bbbb753f2",
    "8": "cb396efe3da82d49cdc1dafdc99cde90",
    "9": "45a94c0a424d28c36277c3db534c2970",
    "10": "3d2618ca1a1fba6106bedc2d7e42c4ff",
    "11": "eb6ebf8790a346f6b1914ef689c1489f",
    "12": "234f29a6609e4c00327c13a56d6cbe29",
    "13": "1dadf76c3811cb4131bd001c3adc0953",
    "14": "7d119bc17a9044021c871d60e9f1c4e0",
    "15": "0429dbd696cbca6a94ddd427c5512ac1",
    "16": "1f24609b7b5cff622ca1a6459906260f",
    "17": "dd32ebdca954cd4cad708595c7023fbd",
    "18": "40e6308edc55423d39baf4b251a714a6",
    "19": "93615374ef8fdb0883dde5a59d9847cf",
    "20": "b2045809c986e9d4350b6aedf0fcf742",
    "21": "9ba9f6f9433d2063d9bfaa3cbae63443",
    "22": "a498811c87c106bd192fc0539a94b2d5",
    "23": "687d1861109d8be2128f85f7dc1dce57",
    "24": "3b2711558f3dd335b91e4450fc4440e5",
    "25": "9e2a2b6b65e5200c637e5a20f2a8f998",
    "26": "32657942c18b28a58686e50783fde9dd",
    "27": "98ad4adecd06673a67ea4decca3d9d54",
    "28": "5d726f65c2b2d5fcc3c1ce40b182eab3",
    "29": "1215ace8969100be16c726c2260f8ca8",
    "30": "8f0768ce4c80ac381248137a1101efe1",
    "31": "bcd13aba1b6b42ac4d26b1b6006478eb",
    "32": "ec049714ade9dde66e13a297a6d2984c",
    "33": "663e15e47743a1692192359ded7ddfd2",
    "34": "d848365c59dcb3f07287be6f0bcac057",
    "35": "50eb87ae4755fa4c866c198583462171",
    "36": "a9bb7d117c4f935f9c30708eae33d384",
    "37": "38f306c756a540365c67d59039e21c44",
    "38": "bcc9ed99ecb80fc927e461a8b189a802",
    "39": "52413e0d83a6be28cd5df555ad61f6b7",
    "40": "141878746c26cfb446cc065be28875a4",
    "41": "35f38c900948cefaa1eb71b3bc0615be",
    "42": "8e5818fc2270948d9bfce6eeb521484d",
    "43": "554aa02cd9c8303c468f3b74671364b7",
    "44": "b53dafb6905c2292e9a614b9030f1ddd",
    "45": "76a9850faf9897be9aec23566da9699a",
    "46": "341842ee3b1aeabf2b8e53bc42dc6602",
    "47": "3e306c96172f2f35bc5ff79e97e113f8",
    "48": "710f2da391e3da46084f0475727ab321",
    "49": "8fc3d063581bbc6cc5e2c1a1b02941a0",
    "50": "420f65b03150d4a3e88757d6f65d603a",
    "51": "9cef659719cb73dc41ca9779f51ab2e6",
    "52": "4ed51ec4b584813987d25bb805e4a4b1",
    "53": "707b15e9642154da6217ce01be94be8b",
    "54": "e0a2c8659434568103d70915850904f9",
    "55": "b170a9425dc0695c8a9edbffd50f52b7",
    "56": "d64aaaa0acfb8fa8f3ac57340e393a5c",
    "57": "5853984349014b3338cfc8a8fef63ac8",
    "58": "13e072a5f8965a76b9ee38fb9f81c076",
    "59": "f98620f4327eb8a39349d2f7bab4f507",
    "60": "b7f0a76f847761a519430bf68eba4e64",
    "61": "f58b49ec288e4f384834b65379f228a6",
    "62": "975bb3024bd67f87abdc07cbe4fb1bf1",
    "63": "04f7ecede6fcfc058dd933142e6f0ca5",
    "64": "9b3e2183503f463e567bc530bec613ec",
    "65": "2713b562f91f34dd6bc89c12abde6fc4",
    "66": "caedeaccf9a43cadc6e51f4d38745a9c",
    "67": "b3a973542fa03352b234178eea622b69",
    "68": "77191d5f24a1ae08f19110c73f1a9568",
    "69": "1997729ab399532fa8eb967fd104f035",
    "70": "31eebfc4125371a12f415be3168ef9ab",
    "71": "0410876c57e46dfbe7a39597e5c35c11",
    "72": "d96e3cfa830888984f036e1ad64cd7ed",
    "73": "48255215602694bf36f56556167f518a",
    "74": "085a6b264c73b35aa9a265eec09ba236",
    "75": "2de2cb128a989cf26597165becca8d62",
    "76": "32806e5d4a6d52fb39bb660f01be9217",
    "77": "d512d09bb4833bf8af509fac1bd8feb0",
    "78": "28b69eb4bd338e911fa16b1b57cf1d4e",
    "79": "798ec71eac8f195570ee1cf5f68edc11",
    "80": "41d28deb3c568f65fe236376e3cd02b9",
    "81": "5b3c953f92bf913819237b675f5cea52",
    "82": "c8b45227941049bf7bc14924dc106219",
    "83": "5138d622cfda19ea8bed412a290d5524",
    "84": "806ca02f043ea17259093512b42f7cd6",
    "85": "b1308b9b1d7c3ae685c5fcb96c64e6de",
    "86": "eefff8d278ee37f439d7007bdcba8523",
    "87": "6536fa70fb1a6cf6fb7a8193c2de0a6f",
    "88": "54711620f6efe46b4eac21087b1e5e1c",
    "89": "c865bfd11b90dc3b8be6877502b1c15c",
    "90": "60d6756cfc33003707744b113ba7d77f",
    "91": "a6493db588202dd34ec0b310ee4ced53",
    "92": "128ed0cb64d4879b0e9db4c2eb6c8284",
    "93": "40b8f6a54f1573d99b02d014b66b92c6",
    "94": "93cd574ca3307667d3179babfd942f1f",
    "95": "aa58f4bb2281deeac50f08c5e43c6b71",
    "96": "7a151072890eca00b5e7a49db247dfa9",
    "97": "2e7453860e6816320dcdc589af176bad",
    "98": "4f9e46a878b77413d3e0f2bc9f749c23",
    "99": "40e928f14337eebc9c1aff22630cc4f6",
    "100": "40e6308edc55423d39baf4b251a714a6",
    "101": "93615374ef8fdb0883dde5a59d9847cf",
    "102": "b2045809c986e9d4350b6aedf0fcf742",
    "103": "ae754a8e6759ef456acca8e0153f2c1d",
    "104": "0de9f01dd6b1035d3417c2bbe581de8d",
    "105": "64ff18e4b440f142cad123ef890486fd",
    "106": "fc02abd7e590df79daa990e7e562ec9a",
    "107": "e50f31d507fe2b6c37ce843a3adf2cb0",
    "108": "88f2fc933ddbdc97b6bcefef2ded4dad",
    "109": "4bc11b2b4d8e387755ae12e40671183e",
    "110": "becf87b200cc33c2d49b2e9bbbb753f2",
    "111": "cb396efe3da82d49cdc1dafdc99cde90",
    "112": "45a94c0a424d28c36277c3db534c2970",
    "113": "3d2618ca1a1fba6106bedc2d7e42c4ff",
    "114": "eb6ebf8790a346f6b1914ef689c1489f",
    "115": "234f29a6609e4c00327c13a56d6cbe29",
    "116": "1dadf76c3811cb4131bd001c3adc0953",
    "117": "7d119bc17a9044021c871d60e9f1c4e0",
    "118": "0429dbd696cbca6a94ddd427c5512ac1",
    "119": "1f24609b7b5cff622ca1a6459906260f",
    "120": "dd32ebdca954cd4cad708595c7023fbd",
    "121": "9ba9f6f9433d2063d9bfaa3cbae63443",
    "122": "a498811c87c106bd192fc0539a94b2d5",
    "123": "687d1861109d8be2128f85f7dc1dce57",
    "124": "3b2711558f3dd335b91e4450fc4440e5",
    "125": "9e2a2b6b65e5200c637e5a20f2a8f998",
    "126": "32657942c18b28a58686e50783fde9dd",
    "127": "98ad4adecd06673a67ea4decca3d9d54",
    "128": "5d726f65c2b2d5fcc3c1ce40b182eab3",
    "129": "1215ace8969100be16c726c2260f8ca8",
    "130": "8f0768ce4c80ac381248137a1101efe1",
    "131": "bcd13aba1b6b42ac4d26b1b6006478eb",
    "132": "bcc9ed99ecb80fc927e461a8b189a802",
    "133": "52413e0d83a6be28cd5df555ad61f6b7",
    "134": "10348f16dd6494bf9f8ad52538125cc5",
    "135": "8f7343e7c08e2a837bda59115b752bdd",
    "136": "710f2da391e3da46084f0475727ab321",
    "137": "3e306c96172f2f35bc5ff79e97e113f8",
    "138": "8fc3d063581bbc6cc5e2c1a1b02941a0",
    "139": "420f65b03150d4a3e88757d6f65d603a",
    "140": "9cef659719cb73dc41ca9779f51ab2e6",
    "141": "4ed51ec4b584813987d25bb805e4a4b1",
    "142": "707b15e9642154da6217ce01be94be8b",
    "143": "e0a2c8659434568103d70915850904f9",
    "144": "b170a9425dc0695c8a9edbffd50f52b7",
    "145": "d64aaaa0acfb8fa8f3ac57340e393a5c",
    "146": "5853984349014b3338cfc8a8fef63ac8",
    "147": "13e072a5f8965a76b9ee38fb9f81c076",
    "148": "f98620f4327eb8a39349d2f7bab4f507",
    "149": "b7f0a76f847761a519430bf68eba4e64",
    "150": "f58b49ec288e4f384834b65379f228a6",
    "151": "975bb3024bd67f87abdc07cbe4fb1bf1",
    "152": "04f7ecede6fcfc058dd933142e6f0ca5",
    "153": "9b3e2183503f463e567bc530bec613ec",
    "154": "2713b562f91f34dd6bc89c12abde6fc4",
    "155": "ec049714ade9dde66e13a297a6d2984c",
    "156": "663e15e47743a1692192359ded7ddfd2",
    "157": "d848365c59dcb3f07287be6f0bcac057",
    "158": "50eb87ae4755fa4c866c198583462171",
    "159": "a9bb7d117c4f935f9c30708eae33d384",
    "160": "38f306c756a540365c67d59039e21c44",
    "161": "caedeaccf9a43cadc6e51f4d38745a9c",
    "162": "b3a973542fa03352b234178eea622b69",
    "163": "77191d5f24a1ae08f19110c73f1a9568",
    "164": "1997729ab399532fa8eb967fd104f035",
    "165": "31eebfc4125371a12f415be3168ef9ab",
    "166": "0410876c57e46dfbe7a39597e5c35c11",
    "167": "d96e3cfa830888984f036e1ad64cd7ed",
    "168": "48255215602694bf36f56556167f518a",
    "169": "085a6b264c73b35aa9a265eec09ba236",
    "170": "2de2cb128a989cf26597165becca8d62",
    "171": "32806e5d4a6d52fb39bb660f01be9217",
    "172": "d512d09bb4833bf8af509fac1bd8feb0",
    "173": "28b69eb4bd338e911fa16b1b57cf1d4e",
    "174": "798ec71eac8f195570ee1cf5f68edc11",
    "175": "41d28deb3c568f65fe236376e3cd02b9",
    "176": "5b3c953f92bf913819237b675f5cea52",
    "177": "c8b45227941049bf7bc14924dc106219",
    "178": "5138d622cfda19ea8bed412a290d5524",
    "179": "806ca02f043ea17259093512b42f7cd6",
    "180": "b1308b9b1d7c3ae685c5fcb96c64e6de",
    "181": "eefff8d278ee37f439d7007bdcba8523",
    "182": "6536fa70fb1a6cf6fb7a8193c2de0a6f",
    "183": "8e3b507d11a82330ce878274bd946c82",
    "184": "4d453e7faa3c391df9ccbea044da8d5d",
    "185": "1f03709f2c0bf57c4784c70a70b2ba65",
    "186": "779d9c9c9e7539fd006cda07d1a355fc",
    "187": "87fecaa95de27c0f490f2b9030b4d6d7",
    "188": "54711620f6efe46b4eac21087b1e5e1c",
    "189": "c865bfd11b90dc3b8be6877502b1c15c",
    "190": "60d6756cfc33003707744b113ba7d77f",
    "191": "a6493db588202dd34ec0b310ee4ced53",
    "192": "128ed0cb64d4879b0e9db4c2eb6c8284",
    "193": "40b8f6a54f1573d99b02d014b66b92c6",
    "194": "93cd574ca3307667d3179babfd942f1f",
    "195": "a5a91b216d1a3d6f5c56e70e3641e4f4",
    "196": "f3b5c7e97acbaa804d39f3c2be63b768",
    "197": "69158fa5688d5a2272089fe2c37a2aa2",
    "198": "a7f86af2224c82aa92f97a1cb968287f",
    "199": "55e433192d2c46d6b602a387318231d6",
    "200": "2e02d16adbc13c34d5b666468995797f",
    "201": "05d2ffc666820c593ecb60c59dff599b",
    "202": "aa58f4bb2281deeac50f08c5e43c6b71",
    "203": "7a151072890eca00b5e7a49db247dfa9",
    "204": "2e7453860e6816320dcdc589af176bad",
    "205": "4f9e46a878b77413d3e0f2bc9f749c23",
    "206": "40e928f14337eebc9c1aff22630cc4f6",
    "207": "34fe2aebad76ca136291ffa92ac9d107",
    "208": "3eadfeeac7c9aed10daeedef966b60ae",
    "209": "8a2a359378c4337bd335152572498952",
    "210": "1c3a4f0f0efebd9db13dc5569613f6fe",
    "211": "66732f3a120b7d1da2cbdd2eb279fcfc",
    "212": "cbca966b3e3835a1cbeb57a37f38e012",
    "213": "502b94c75c9209bbcda1e2dc61c85e44",
    "214": "0dc2145760887fab509da736540d26c1",
    "215": "d0923ecc2cd43e61a60c4cd440a0e456",
    "216": "640e05f998269714db14b79974b12e55",
    "217": "1337afcc571ac71ab94a061a717b5be4",
    "218": "6ad2abe97975a30cf7834d81ae906f10",
    "219": "78e266684d4af8b09bd0dd110b799726",
    "220": "13ea757f934697c8df214735ee3e0a72",
    "221": "4c0c763080d4fe1a98e94a94695e1f8b",
    "222": "4dddae594fb36e27200a64da0db666f7",
    "223": "9e18babd85b1e5e5fc370005fcdedf71",
    "224": "2587fcbf951bdbfb9262363a1582bd11",
    "225": "8a46fed585a26c83d0983ed5f4ba600f",
    "226": "413b88312249299ecd0f896a0f317be6",
    "227": "a10612232743b3c387624810236004d9",
    "228": "2d0788fe5219ea9a8d5c0a5b6fe15d23",
    "229": "2131da5d21b439c223291782f2f9cbaa",
    "230": "c4176b26bdaa37068e659a1d31b8478b",
    "231": "7fe15dc1d53db9fc5e811f51db831bc3",
    "232": "012321cd59f9b652cf2d57cbb1812cfb",
    "233": "c809e7a3ef6c727675e4f342d6a8e8b2",
    "234": "5bd0240d8450c2b1553575a78e4c2f64",
    "235": "61327c7498b096b60450e95b3191f002",
    "236": "826d439644c53c1db86f2c3877603ded",
    "237": "ee94f1ef5d3022883151baeda73a1a73",
    "238": "7b08a646bcddb6f787274ac63455f170"
  },
  "chunkIdToLabel": {
    "ae754a8e6759ef456acca8e0153f2c1d": 103,
    "0de9f01dd6b1035d3417c2bbe581de8d": 104,
    "64ff18e4b440f142cad123ef890486fd": 105,
    "fc02abd7e590df79daa990e7e562ec9a": 106,
    "e50f31d507fe2b6c37ce843a3adf2cb0": 107,
    "88f2fc933ddbdc97b6bcefef2ded4dad": 108,
    "4bc11b2b4d8e387755ae12e40671183e": 109,
    "becf87b200cc33c2d49b2e9bbbb753f2": 110,
    "cb396efe3da82d49cdc1dafdc99cde90": 111,
    "45a94c0a424d28c36277c3db534c2970": 112,
    "3d2618ca1a1fba6106bedc2d7e42c4ff": 113,
    "eb6ebf8790a346f6b1914ef689c1489f": 114,
    "234f29a6609e4c00327c13a56d6cbe29": 115,
    "1dadf76c3811cb4131bd001c3adc0953": 116,
    "7d119bc17a9044021c871d60e9f1c4e0": 117,
    "0429dbd696cbca6a94ddd427c5512ac1": 118,
    "1f24609b7b5cff622ca1a6459906260f": 119,
    "dd32ebdca954cd4cad708595c7023fbd": 120,
    "40e6308edc55423d39baf4b251a714a6": 100,
    "93615374ef8fdb0883dde5a59d9847cf": 101,
    "b2045809c986e9d4350b6aedf0fcf742": 102,
    "9ba9f6f9433d2063d9bfaa3cbae63443": 121,
    "a498811c87c106bd192fc0539a94b2d5": 122,
    "687d1861109d8be2128f85f7dc1dce57": 123,
    "3b2711558f3dd335b91e4450fc4440e5": 124,
    "9e2a2b6b65e5200c637e5a20f2a8f998": 125,
    "32657942c18b28a58686e50783fde9dd": 126,
    "98ad4adecd06673a67ea4decca3d9d54": 127,
    "5d726f65c2b2d5fcc3c1ce40b182eab3": 128,
    "1215ace8969100be16c726c2260f8ca8": 129,
    "8f0768ce4c80ac381248137a1101efe1": 130,
    "bcd13aba1b6b42ac4d26b1b6006478eb": 131,
    "ec049714ade9dde66e13a297a6d2984c": 155,
    "663e15e47743a1692192359ded7ddfd2": 156,
    "d848365c59dcb3f07287be6f0bcac057": 157,
    "50eb87ae4755fa4c866c198583462171": 158,
    "a9bb7d117c4f935f9c30708eae33d384": 159,
    "38f306c756a540365c67d59039e21c44": 160,
    "bcc9ed99ecb80fc927e461a8b189a802": 132,
    "52413e0d83a6be28cd5df555ad61f6b7": 133,
    "141878746c26cfb446cc065be28875a4": 40,
    "35f38c900948cefaa1eb71b3bc0615be": 41,
    "8e5818fc2270948d9bfce6eeb521484d": 42,
    "554aa02cd9c8303c468f3b74671364b7": 43,
    "b53dafb6905c2292e9a614b9030f1ddd": 44,
    "76a9850faf9897be9aec23566da9699a": 45,
    "341842ee3b1aeabf2b8e53bc42dc6602": 46,
    "3e306c96172f2f35bc5ff79e97e113f8": 137,
    "710f2da391e3da46084f0475727ab321": 136,
    "8fc3d063581bbc6cc5e2c1a1b02941a0": 138,
    "420f65b03150d4a3e88757d6f65d603a": 139,
    "9cef659719cb73dc41ca9779f51ab2e6": 140,
    "4ed51ec4b584813987d25bb805e4a4b1": 141,
    "707b15e9642154da6217ce01be94be8b": 142,
    "e0a2c8659434568103d70915850904f9": 143,
    "b170a9425dc0695c8a9edbffd50f52b7": 144,
    "d64aaaa0acfb8fa8f3ac57340e393a5c": 145,
    "5853984349014b3338cfc8a8fef63ac8": 146,
    "13e072a5f8965a76b9ee38fb9f81c076": 147,
    "f98620f4327eb8a39349d2f7bab4f507": 148,
    "b7f0a76f847761a519430bf68eba4e64": 149,
    "f58b49ec288e4f384834b65379f228a6": 150,
    "975bb3024bd67f87abdc07cbe4fb1bf1": 151,
    "04f7ecede6fcfc058dd933142e6f0ca5": 152,
    "9b3e2183503f463e567bc530bec613ec": 153,
    "2713b562f91f34dd6bc89c12abde6fc4": 154,
    "caedeaccf9a43cadc6e51f4d38745a9c": 161,
    "b3a973542fa03352b234178eea622b69": 162,
    "77191d5f24a1ae08f19110c73f1a9568": 163,
    "1997729ab399532fa8eb967fd104f035": 164,
    "31eebfc4125371a12f415be3168ef9ab": 165,
    "0410876c57e46dfbe7a39597e5c35c11": 166,
    "d96e3cfa830888984f036e1ad64cd7ed": 167,
    "48255215602694bf36f56556167f518a": 168,
    "085a6b264c73b35aa9a265eec09ba236": 169,
    "2de2cb128a989cf26597165becca8d62": 170,
    "32806e5d4a6d52fb39bb660f01be9217": 171,
    "d512d09bb4833bf8af509fac1bd8feb0": 172,
    "28b69eb4bd338e911fa16b1b57cf1d4e": 173,
    "798ec71eac8f195570ee1cf5f68edc11": 174,
    "41d28deb3c568f65fe236376e3cd02b9": 175,
    "5b3c953f92bf913819237b675f5cea52": 176,
    "c8b45227941049bf7bc14924dc106219": 177,
    "5138d622cfda19ea8bed412a290d5524": 178,
    "806ca02f043ea17259093512b42f7cd6": 179,
    "b1308b9b1d7c3ae685c5fcb96c64e6de": 180,
    "eefff8d278ee37f439d7007bdcba8523": 181,
    "6536fa70fb1a6cf6fb7a8193c2de0a6f": 182,
    "54711620f6efe46b4eac21087b1e5e1c": 188,
    "c865bfd11b90dc3b8be6877502b1c15c": 189,
    "60d6756cfc33003707744b113ba7d77f": 190,
    "a6493db588202dd34ec0b310ee4ced53": 191,
    "128ed0cb64d4879b0e9db4c2eb6c8284": 192,
    "40b8f6a54f1573d99b02d014b66b92c6": 193,
    "93cd574ca3307667d3179babfd942f1f": 194,
    "aa58f4bb2281deeac50f08c5e43c6b71": 202,
    "7a151072890eca00b5e7a49db247dfa9": 203,
    "2e7453860e6816320dcdc589af176bad": 204,
    "4f9e46a878b77413d3e0f2bc9f749c23": 205,
    "40e928f14337eebc9c1aff22630cc4f6": 206,
    "10348f16dd6494bf9f8ad52538125cc5": 134,
    "8f7343e7c08e2a837bda59115b752bdd": 135,
    "8e3b507d11a82330ce878274bd946c82": 183,
    "4d453e7faa3c391df9ccbea044da8d5d": 184,
    "1f03709f2c0bf57c4784c70a70b2ba65": 185,
    "779d9c9c9e7539fd006cda07d1a355fc": 186,
    "87fecaa95de27c0f490f2b9030b4d6d7": 187,
    "a5a91b216d1a3d6f5c56e70e3641e4f4": 195,
    "f3b5c7e97acbaa804d39f3c2be63b768": 196,
    "69158fa5688d5a2272089fe2c37a2aa2": 197,
    "a7f86af2224c82aa92f97a1cb968287f": 198,
    "55e433192d2c46d6b602a387318231d6": 199,
    "2e02d16adbc13c34d5b666468995797f": 200,
    "05d2ffc666820c593ecb60c59dff599b": 201,
    "34fe2aebad76ca136291ffa92ac9d107": 207,
    "3eadfeeac7c9aed10daeedef966b60ae": 208,
    "8a2a359378c4337bd335152572498952": 209,
    "1c3a4f0f0efebd9db13dc5569613f6fe": 210,
    "66732f3a120b7d1da2cbdd2eb279fcfc": 211,
    "cbca966b3e3835a1cbeb57a37f38e012": 212,
    "502b94c75c9209bbcda1e2dc61c85e44": 213,
    "0dc2145760887fab509da736540d26c1": 214,
    "d0923ecc2cd43e61a60c4cd440a0e456": 215,
    "640e05f998269714db14b79974b12e55": 216,
    "1337afcc571ac71ab94a061a717b5be4": 217,
    "6ad2abe97975a30cf7834d81ae906f10": 218,
    "78e266684d4af8b09bd0dd110b799726": 219,
    "13ea757f934697c8df214735ee3e0a72": 220,
    "4c0c763080d4fe1a98e94a94695e1f8b": 221,
    "4dddae594fb36e27200a64da0db666f7": 222,
    "9e18babd85b1e5e5fc370005fcdedf71": 223,
    "2587fcbf951bdbfb9262363a1582bd11": 224,
    "8a46fed585a26c83d0983ed5f4ba600f": 225,
    "413b88312249299ecd0f896a0f317be6": 226,
    "a10612232743b3c387624810236004d9": 227,
    "2d0788fe5219ea9a8d5c0a5b6fe15d23": 228,
    "2131da5d21b439c223291782f2f9cbaa": 229,
    "c4176b26bdaa37068e659a1d31b8478b": 230,
    "7fe15dc1d53db9fc5e811f51db831bc3": 231,
    "012321cd59f9b652cf2d57cbb1812cfb": 232,
    "c809e7a3ef6c727675e4f342d6a8e8b2": 233,
    "5bd0240d8450c2b1553575a78e4c2f64": 234,
    "61327c7498b096b60450e95b3191f002": 235,
    "826d439644c53c1db86f2c3877603ded": 236,
    "ee94f1ef5d3022883151baeda73a1a73": 237,
    "7b08a646bcddb6f787274ac63455f170": 238
  },
  "nextLabel": 239
}
```

## File: .env

###  (lines 1-2)
```dotenv
GEMINI_API_KEY=AIzaSyAvKRkYcD_oIeuRKOwIxHP24ZNf8os5rps

```

## File: .gitignore

###  (lines 1-35)
```ignore
# dependencies (bun install)
node_modules

# output
out
dist
*.tgz

# code coverage
coverage
*.lcov

# logs
logs
_.log
report.[0-9]_.[0-9]_.[0-9]_.[0-9]_.json

# dotenv environment variable files
.env
.env.development.local
.env.test.local
.env.production.local
.env.local

# caches
.eslintcache
.cache
*.tsbuildinfo

# IntelliJ based IDEs
.idea

# Finder (MacOS) folder config
.DS_Store

```

## File: ARCHITECTURE.html

### ARCHITECTURE (lines 1-406)
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>cli — Architecture</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "SF Mono", "Fira Code", "Cascadia Code", ui-monospace, monospace;
      background: #0d0d0f;
      color: #e2e2e5;
      min-height: 100vh;
      padding: 28px 20px 40px;
    }

    /* ── Header ── */
    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
      border-bottom: 1px solid rgba(255,255,255,0.07);
      padding-bottom: 16px;
    }
    .header-left { display: flex; align-items: baseline; gap: 10px; }
    .title {
      font-size: 15px;
      font-weight: 600;
      color: #f0f0f2;
      letter-spacing: -0.01em;
    }
    .subtitle {
      font-size: 11px;
      color: #666;
      letter-spacing: 0.03em;
    }
    .stats { font-size: 11px; color: #555; }
    .stats span { color: #888; }

    /* ── Reset button ── */
    .reset-btn {
      font-family: inherit;
      font-size: 11px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 5px;
      padding: 5px 12px;
      color: #888;
      cursor: pointer;
      transition: all 0.15s;
      letter-spacing: 0.03em;
    }
    .reset-btn:hover { background: rgba(255,255,255,0.08); color: #ccc; }

    /* ── Legend ── */
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 10px;
      color: #555;
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .legend-dot {
      width: 8px; height: 8px;
      border-radius: 2px;
      border: 1px solid;
      flex-shrink: 0;
    }

    /* ── Canvas ── */
    .arch-canvas { position: relative; width: 100%; }

    /* ── Group cards ── */
    .group-card {
      position: absolute;
      border-radius: 8px;
      border: 1px solid;
      padding: 9px 10px 10px;
      transition: opacity 0.2s;
      backdrop-filter: blur(0px);
    }
    .group-card.all-dimmed { opacity: 0.12; }

    .group-title {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 7px;
      padding-bottom: 5px;
      border-bottom: 1px solid currentColor;
      opacity: 0.5;
    }

    /* ── File pills ── */
    .node-pill {
      font-size: 10px;
      padding: 3px 7px;
      border-radius: 3px;
      margin: 2px 2px;
      display: inline-block;
      cursor: pointer;
      transition: all 0.15s;
      border: 1px solid transparent;
      line-height: 1.5;
      white-space: nowrap;
      opacity: 0.75;
      letter-spacing: 0.01em;
    }
    .node-pill:hover { opacity: 1; transform: translateY(-1px); }
    .node-pill.selected {
      opacity: 1;
      border-color: #4f8ef7 !important;
      box-shadow: 0 0 0 2px rgba(79,142,247,0.2);
    }
    .node-pill.dimmed { opacity: 0.08; pointer-events: none; }
    .node-pill.connected { opacity: 1; }

    /* ── SVG edges ── */
    svg.edge-layer {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      overflow: visible;
    }

    /* ── Info panel ── */
    .info-panel {
      background: #141416;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 8px;
      padding: 14px 16px;
      margin-top: 14px;
      font-size: 11px;
      min-height: 72px;
    }
    .info-file {
      font-size: 12px;
      font-weight: 600;
      color: #f0f0f2;
      margin-bottom: 10px;
      word-break: break-all;
      letter-spacing: -0.01em;
    }
    .deps-row { display: flex; gap: 20px; flex-wrap: wrap; }
    .dep-col { flex: 1; min-width: 140px; }
    .dep-label {
      color: #444;
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      margin-bottom: 6px;
    }
    .dep-chip {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 3px;
      padding: 2px 7px;
      font-size: 10px;
      display: inline-block;
      margin: 2px;
      color: #777;
      cursor: pointer;
      transition: all 0.15s;
    }
    .dep-chip:hover { color: #4f8ef7; border-color: rgba(79,142,247,0.4); background: rgba(79,142,247,0.06); }
    .empty-hint { color: #333; font-style: italic; font-size: 10px; }
    .placeholder { color: #444; font-size: 11px; }

    /* ── Edge legend ── */
    .edge-legend {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      margin-top: 10px;
    }
    .edge-legend-item { display: flex; align-items: center; gap: 5px; font-size: 10px; color: #444; letter-spacing: 0.03em; }
    .edge-legend-line { width: 20px; height: 1.5px; border-radius: 1px; }
  </style>
</head>
<body>

<div class="header">
  <div class="header-left">
    <span class="title">cli</span>
    <span class="subtitle">architecture</span>
  </div>
  <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
    <span class="stats"><span>43</span> files &nbsp;·&nbsp; <span>76</span> edges</span>
    <button class="reset-btn" id="resetBtn">↺ reset</button>
  </div>
</div>

<div class="legend" id="legend"></div>

<div class="arch-canvas" id="canvas">
  <svg class="edge-layer" id="edgeSvg">
    <defs>
      <marker id="ah-import" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#4f8ef7" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="ah-usedby" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#34d399" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>
  </svg>
</div>

<div class="info-panel" id="infoPanel">
  <div class="placeholder">select a file to inspect its connections</div>
</div>

<div class="edge-legend">
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#4f8ef7"></div>imports (outgoing)
  </div>
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#34d399"></div>used by (incoming)
  </div>
</div>

<script>
const GROUPS = [{"label":"VSCode Extension","color":"#1d4ed8","bg":"rgba(29,78,216,0.06)","border":"rgba(29,78,216,0.28)","files":["context-engine-vscode/src/commands/generateContext.ts","context-engine-vscode/src/commands/indexProject.ts","context-engine-vscode/src/commands/queryContext.ts","context-engine-vscode/src/engine/installer.ts","context-engine-vscode/src/engine/runner.ts","context-engine-vscode/src/extension.ts","context-engine-vscode/src/providers/contextPanel.ts","context-engine-vscode/src/providers/statusBar.ts"]},{"label":"Scratch / Scripts","color":"#9a3412","bg":"rgba(154,52,18,0.06)","border":"rgba(154,52,18,0.25)","files":["scratch/listModels.ts","scratch/testChunker.ts","scratch/testClass.ts","scratch/testGrammars.ts","scratch/testHNSW.ts","scratch/testProject.ts","scratch/testWalker.ts","scripts/eval.ts"]},{"label":"CLI","color":"#7c3aed","bg":"rgba(124,58,237,0.06)","border":"rgba(124,58,237,0.28)","files":["src/cli/commands/generate.ts","src/cli/commands/index.ts","src/cli/commands/query.ts","src/cli/commands/viz.ts","src/cli/commands/watch.ts","src/cli/index.ts"]},{"label":"Embeddings","color":"#be185d","bg":"rgba(190,24,93,0.06)","border":"rgba(190,24,93,0.28)","files":["src/embeddings/geminiClient.ts","src/embeddings/hnswIndex.ts"]},{"label":"Utils / Shared","color":"#525252","bg":"rgba(82,82,82,0.06)","border":"rgba(82,82,82,0.22)","files":["src/generator/fileGenerator.ts","src/git/gitContext.ts","src/types.ts","src/utils/configLoader.ts","src/utils/hasher.ts","src/utils/tokenCounter.ts"]},{"label":"Graph","color":"#0f766e","bg":"rgba(15,118,110,0.06)","border":"rgba(15,118,110,0.28)","files":["src/graph/edgeResolver.ts","src/graph/graphStore.ts","src/graph/symbolTable.ts","src/graph/traversal.ts"]},{"label":"Parser","color":"#0369a1","bg":"rgba(3,105,161,0.06)","border":"rgba(3,105,161,0.28)","files":["src/parser/chunker.ts","src/parser/languages/python.ts","src/parser/languages/typescript.ts","src/parser/symbolExtractor.ts"]},{"label":"Retrieval","color":"#b45309","bg":"rgba(180,83,9,0.06)","border":"rgba(180,83,9,0.28)","files":["src/retrieval/assembler.ts","src/retrieval/queryEngine.ts","src/retrieval/scorer.ts"]},{"label":"Walker","color":"#15803d","bg":"rgba(21,128,61,0.06)","border":"rgba(21,128,61,0.28)","files":["src/walker/fileWalker.ts","src/walker/languageDetector.ts"]}];
const ADJ   = {"context-engine-vscode/src/commands/generateContext.ts":["context-engine-vscode/src/extension.ts","context-engine-vscode/src/engine/runner.ts"],"context-engine-vscode/src/commands/indexProject.ts":["context-engine-vscode/src/extension.ts","context-engine-vscode/src/engine/runner.ts"],"context-engine-vscode/src/commands/queryContext.ts":["context-engine-vscode/src/extension.ts","context-engine-vscode/src/engine/runner.ts","context-engine-vscode/src/providers/contextPanel.ts"],"context-engine-vscode/src/engine/installer.ts":["context-engine-vscode/src/engine/runner.ts"],"context-engine-vscode/src/engine/runner.ts":[],"context-engine-vscode/src/extension.ts":["context-engine-vscode/src/providers/statusBar.ts","context-engine-vscode/src/engine/installer.ts","context-engine-vscode/src/commands/indexProject.ts","context-engine-vscode/src/commands/generateContext.ts","context-engine-vscode/src/commands/queryContext.ts"],"context-engine-vscode/src/providers/contextPanel.ts":[],"context-engine-vscode/src/providers/statusBar.ts":[],"scratch/listModels.ts":[],"scratch/testChunker.ts":["src/parser/chunker.ts"],"scratch/testClass.ts":[],"scratch/testGrammars.ts":[],"scratch/testHNSW.ts":[],"scratch/testProject.ts":["src/walker/fileWalker.ts","src/graph/symbolTable.ts","src/graph/graphStore.ts","src/parser/chunker.ts","src/graph/edgeResolver.ts"],"scratch/testWalker.ts":["src/walker/fileWalker.ts"],"scripts/eval.ts":["src/utils/configLoader.ts","src/graph/graphStore.ts","src/retrieval/queryEngine.ts"],"src/cli/commands/generate.ts":["src/cli/index.ts","src/utils/configLoader.ts","src/generator/fileGenerator.ts","src/graph/graphStore.ts","src/utils/tokenCounter.ts"],"src/cli/commands/index.ts":["src/cli/index.ts","src/utils/configLoader.ts","src/walker/fileWalker.ts","src/graph/symbolTable.ts","src/graph/graphStore.ts","src/parser/chunker.ts","src/graph/edgeResolver.ts","src/embeddings/geminiClient.ts","src/embeddings/hnswIndex.ts"],"src/cli/commands/query.ts":["src/cli/index.ts","src/utils/configLoader.ts","src/graph/graphStore.ts","src/retrieval/queryEngine.ts","src/utils/tokenCounter.ts"],"src/cli/commands/viz.ts":["src/cli/index.ts","src/graph/graphStore.ts"],"src/cli/commands/watch.ts":["src/cli/index.ts"],"src/cli/index.ts":[],"src/embeddings/geminiClient.ts":["src/types.ts"],"src/embeddings/hnswIndex.ts":["src/embeddings/geminiClient.ts"],"src/generator/fileGenerator.ts":["src/graph/graphStore.ts","src/utils/tokenCounter.ts"],"src/git/gitContext.ts":[],"src/graph/edgeResolver.ts":["src/graph/symbolTable.ts","src/types.ts","src/embeddings/hnswIndex.ts"],"src/graph/graphStore.ts":["src/types.ts"],"src/graph/symbolTable.ts":["src/types.ts"],"src/graph/traversal.ts":["src/types.ts","src/graph/graphStore.ts"],"src/parser/chunker.ts":["scratch/testGrammars.ts","src/types.ts","src/parser/languages/python.ts","src/parser/languages/typescript.ts","src/parser/symbolExtractor.ts"],"src/parser/languages/python.ts":[],"src/parser/languages/typescript.ts":[],"src/parser/symbolExtractor.ts":[],"src/retrieval/assembler.ts":["src/types.ts","src/graph/graphStore.ts","src/utils/tokenCounter.ts","src/graph/traversal.ts"],"src/retrieval/queryEngine.ts":["src/types.ts","src/graph/graphStore.ts","src/embeddings/geminiClient.ts","src/embeddings/hnswIndex.ts","src/retrieval/assembler.ts","src/git/gitContext.ts","src/retrieval/scorer.ts"],"src/retrieval/scorer.ts":["src/types.ts"],"src/types.ts":[],"src/utils/configLoader.ts":[],"src/utils/hasher.ts":[],"src/utils/tokenCounter.ts":[],"src/walker/fileWalker.ts":["src/types.ts","src/walker/languageDetector.ts","src/utils/hasher.ts"],"src/walker/languageDetector.ts":[]};
const RADJ  = {"context-engine-vscode/src/commands/generateContext.ts":["context-engine-vscode/src/extension.ts"],"context-engine-vscode/src/commands/indexProject.ts":["context-engine-vscode/src/extension.ts"],"context-engine-vscode/src/commands/queryContext.ts":["context-engine-vscode/src/extension.ts"],"context-engine-vscode/src/engine/installer.ts":["context-engine-vscode/src/extension.ts"],"context-engine-vscode/src/engine/runner.ts":["context-engine-vscode/src/commands/generateContext.ts","context-engine-vscode/src/commands/indexProject.ts","context-engine-vscode/src/commands/queryContext.ts","context-engine-vscode/src/engine/installer.ts"],"context-engine-vscode/src/extension.ts":["context-engine-vscode/src/commands/generateContext.ts","context-engine-vscode/src/commands/indexProject.ts","context-engine-vscode/src/commands/queryContext.ts"],"context-engine-vscode/src/providers/contextPanel.ts":["context-engine-vscode/src/commands/queryContext.ts"],"context-engine-vscode/src/providers/statusBar.ts":["context-engine-vscode/src/extension.ts"],"scratch/listModels.ts":[],"scratch/testChunker.ts":[],"scratch/testClass.ts":[],"scratch/testGrammars.ts":["src/parser/chunker.ts"],"scratch/testHNSW.ts":[],"scratch/testProject.ts":[],"scratch/testWalker.ts":[],"scripts/eval.ts":[],"src/cli/commands/generate.ts":[],"src/cli/commands/index.ts":[],"src/cli/commands/query.ts":[],"src/cli/commands/viz.ts":[],"src/cli/commands/watch.ts":[],"src/cli/index.ts":["src/cli/commands/generate.ts","src/cli/commands/index.ts","src/cli/commands/query.ts","src/cli/commands/viz.ts","src/cli/commands/watch.ts"],"src/embeddings/geminiClient.ts":["src/embeddings/hnswIndex.ts","src/retrieval/queryEngine.ts","src/cli/commands/index.ts"],"src/embeddings/hnswIndex.ts":["src/graph/edgeResolver.ts","src/retrieval/queryEngine.ts","src/cli/commands/index.ts"],"src/generator/fileGenerator.ts":["src/cli/commands/generate.ts"],"src/git/gitContext.ts":["src/retrieval/queryEngine.ts"],"src/graph/edgeResolver.ts":["scratch/testProject.ts","src/cli/commands/index.ts"],"src/graph/graphStore.ts":["scratch/testProject.ts","scripts/eval.ts","src/generator/fileGenerator.ts","src/graph/traversal.ts","src/retrieval/assembler.ts","src/retrieval/queryEngine.ts","src/cli/commands/generate.ts","src/cli/commands/index.ts","src/cli/commands/query.ts","src/cli/commands/viz.ts"],"src/graph/symbolTable.ts":["scratch/testProject.ts","src/graph/edgeResolver.ts","src/cli/commands/index.ts"],"src/graph/traversal.ts":["src/retrieval/assembler.ts"],"src/parser/chunker.ts":["scratch/testChunker.ts","scratch/testProject.ts","src/cli/commands/index.ts"],"src/parser/languages/python.ts":["src/parser/chunker.ts"],"src/parser/languages/typescript.ts":["src/parser/chunker.ts"],"src/parser/symbolExtractor.ts":["src/parser/chunker.ts"],"src/retrieval/assembler.ts":["src/retrieval/queryEngine.ts"],"src/retrieval/queryEngine.ts":["scripts/eval.ts","src/cli/commands/query.ts"],"src/retrieval/scorer.ts":["src/retrieval/queryEngine.ts"],"src/types.ts":["src/embeddings/geminiClient.ts","src/graph/edgeResolver.ts","src/graph/graphStore.ts","src/graph/symbolTable.ts","src/graph/traversal.ts","src/parser/chunker.ts","src/walker/fileWalker.ts","src/retrieval/assembler.ts","src/retrieval/queryEngine.ts","src/retrieval/scorer.ts"],"src/utils/configLoader.ts":["scripts/eval.ts","src/cli/commands/generate.ts","src/cli/commands/index.ts","src/cli/commands/query.ts"],"src/utils/hasher.ts":["src/walker/fileWalker.ts"],"src/utils/tokenCounter.ts":["src/generator/fileGenerator.ts","src/retrieval/assembler.ts","src/cli/commands/generate.ts","src/cli/commands/query.ts"],"src/walker/fileWalker.ts":["scratch/testProject.ts","scratch/testWalker.ts","src/cli/commands/index.ts"],"src/walker/languageDetector.ts":["src/walker/fileWalker.ts"]};

function shortName(f) {
  return f.split('/').pop().replace(/\.ts$/, '');
}

const canvas   = document.getElementById('canvas');
const edgeSvg  = document.getElementById('edgeSvg');
const infoPanel = document.getElementById('infoPanel');
const legendEl = document.getElementById('legend');

// Legend
GROUPS.forEach(g => {
  const item = document.createElement('div');
  item.className = 'legend-item';
  item.innerHTML = `<div class="legend-dot" style="background:${g.bg};border-color:${g.border};"></div><span>${g.label}</span>`;
  legendEl.appendChild(item);
});

let selectedFile = null;
let edgeEls = [];

function layout() {
  const W = canvas.offsetWidth;
  const COL = W < 500 ? 1 : W < 800 ? 2 : 3;
  const GUTTER = 12;
  const colW = Math.floor((W - GUTTER * (COL + 1)) / COL);
  const colHeights = Array(COL).fill(GUTTER);

  canvas.querySelectorAll('.group-card').forEach(e => e.remove());

  GROUPS.forEach((g, gi) => {
    const col = gi % COL;
    const x = GUTTER + col * (colW + GUTTER);
    const y = colHeights[col];

    const card = document.createElement('div');
    card.className = 'group-card';
    card.dataset.gid = g.label;
    card.style.cssText = `left:${x}px;top:${y}px;width:${colW}px;background:${g.bg};border-color:${g.border};color:${g.color};`;

    const title = document.createElement('div');
    title.className = 'group-title';
    title.textContent = g.label;
    card.appendChild(title);

    const pillsDiv = document.createElement('div');
    (g.files || []).forEach(f => {
      const pill = document.createElement('span');
      pill.className = 'node-pill';
      pill.dataset.file = f;
      pill.textContent = shortName(f);
      pill.title = f;
      pill.style.cssText = `background:${g.bg};color:${g.color};border-color:${g.border};`;
      pill.addEventListener('click', () => selectFile(f));
      pillsDiv.appendChild(pill);
    });
    card.appendChild(pillsDiv);
    canvas.appendChild(card);

    const rows = Math.ceil((g.files || []).length / Math.max(1, Math.floor(colW / 85)));
    colHeights[col] += 32 + rows * 26 + 16 + GUTTER;
  });

  const totalH = Math.max(...colHeights) + 20;
  canvas.style.height = totalH + 'px';
  edgeSvg.setAttribute('viewBox', `0 0 ${W} ${totalH}`);
}

function getCenter(el) {
  const r  = el.getBoundingClientRect();
  const cr = canvas.getBoundingClientRect();
  return { x: r.left - cr.left + r.width / 2, y: r.top - cr.top + r.height / 2 };
}

function drawEdge(from, to, color, markerId) {
  const dx = to.x - from.x;
  const mx = from.x + dx * 0.5;
  const d = `M${from.x},${from.y} C${mx},${from.y} ${mx},${to.y} ${to.x},${to.y}`;
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', color);
  path.setAttribute('stroke-width', '1.2');
  path.setAttribute('opacity', '0.65');
  path.setAttribute('marker-end', `url(#${markerId})`);
  edgeSvg.appendChild(path);
  edgeEls.push(path);
}

function selectFile(f) {
  if (selectedFile === f) { resetAll(); return; }
  selectedFile = f;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];

  const imports = ADJ[f]  || [];
  const usedBy  = RADJ[f] || [];
  const connected = new Set([f, ...imports, ...usedBy]);

  canvas.querySelectorAll('.node-pill').forEach(p => {
    p.classList.remove('selected', 'dimmed', 'connected');
    const pf = p.dataset.file;
    if (pf === f)              p.classList.add('selected');
    else if (connected.has(pf)) p.classList.add('connected');
    else                        p.classList.add('dimmed');
  });

  canvas.querySelectorAll('.group-card').forEach(card => {
    const g = GROUPS.find(x => x.label === card.dataset.gid);
    const hasConn = g && (g.files || []).some(gf => connected.has(gf));
    card.classList.toggle('all-dimmed', !hasConn);
  });

  requestAnimationFrame(() => {
    const srcEl = canvas.querySelector(`.node-pill[data-file="${CSS.escape(f)}"]`);
    if (!srcEl) return;
    const srcC = getCenter(srcEl);
    imports.forEach(target => {
      const tEl = canvas.querySelector(`.node-pill[data-file="${CSS.escape(target)}"]`);
      if (tEl) drawEdge(srcC, getCenter(tEl), '#4f8ef7', 'ah-import');
    });
    usedBy.forEach(src => {
      const sEl = canvas.querySelector(`.node-pill[data-file="${CSS.escape(src)}"]`);
      if (sEl) drawEdge(getCenter(sEl), srcC, '#34d399', 'ah-usedby');
    });
  });

  infoPanel.innerHTML = `
    <div class="info-file">${f}</div>
    <div class="deps-row">
      <div class="dep-col">
        <div class="dep-label">imports (${imports.length})</div>
        ${imports.length
          ? imports.map(t => `<span class="dep-chip" title="${t}" onclick="selectFile('${t.replace(/'/g, "\\'")}')">→ ${shortName(t)}</span>`).join('')
          : '<span class="empty-hint">no outgoing imports</span>'}
      </div>
      <div class="dep-col">
        <div class="dep-label">used by (${usedBy.length})</div>
        ${usedBy.length
          ? usedBy.map(t => `<span class="dep-chip" title="${t}" onclick="selectFile('${t.replace(/'/g, "\\'")}')">← ${shortName(t)}</span>`).join('')
          : '<span class="empty-hint">not imported anywhere</span>'}
      </div>
    </div>`;
}

function resetAll() {
  selectedFile = null;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];
  canvas.querySelectorAll('.node-pill').forEach(p => p.classList.remove('selected', 'dimmed', 'connected'));
  canvas.querySelectorAll('.group-card').forEach(c => c.classList.remove('all-dimmed'));
  infoPanel.innerHTML = '<div class="placeholder">select a file to inspect its connections</div>';
}

window.selectFile = selectFile;
document.getElementById('resetBtn').addEventListener('click', resetAll);

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { resetAll(); layout(); }, 150);
});

layout();
</script>
</body>
</html>
```

## File: CODEBASE.md

### CODEBASE (lines 1-2827)
```markdown
# Project Context

## File: context-engine-vscode/src/commands/generateContext.ts

### context-engine-vscode.src.commands.generateContext.registerGenerateContext (lines 10-43)
```typescript
async function registerGenerateContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.generate', async (uri?: vscode.Uri) => {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = uri ? uri.fsPath : workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Generating Context File...",
    }, async () => {
      try {
        const result = await runEngine(['generate'], rootDir, (line) => {
          outputChannel.append(line);
        });

        // Open the generated file
        const outputPath = path.join(rootDir, 'CODEBASE.md');
        const doc = await vscode.workspace.openTextDocument(outputPath);
        await vscode.window.showTextDocument(doc, vscode.ViewColumn.Beside);

        if (result.stderr.includes('compact mode')) {
          vscode.window.showWarningMessage('Context generated in compact mode. Try indexing with embeddings for more detail.');
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Generation failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
```

## File: context-engine-vscode/src/commands/indexProject.ts

### context-engine-vscode.src.commands.indexProject.registerIndexProject (lines 9-55)
```typescript
async function registerIndexProject(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.index', async (uriOrOptions?: vscode.Uri | { withEmbeddings?: boolean }) => {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
      vscode.window.showErrorMessage('No workspace folder open.');
      return;
    }

    // Determine targeting: either the right-clicked folder or the workspace root
    let rootDir = workspaceFolders[0].uri.fsPath;
    let withEmbeddings = false;

    if (uriOrOptions instanceof vscode.Uri) {
      rootDir = uriOrOptions.fsPath;
    } else if (uriOrOptions && typeof uriOrOptions === 'object' && 'withEmbeddings' in uriOrOptions) {
      withEmbeddings = !!uriOrOptions.withEmbeddings;
    }

    const outputChannel = getOutputChannel();
    const args = ['index'];
    if (withEmbeddings) {
      args.push('--with-embeddings');
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: withEmbeddings ? "Indexing with Embeddings..." : "Indexing Folder...",
      cancellable: false
    }, async (progress) => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });
        vscode.window.showInformationMessage('✓ Indexing complete.');
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Indexing failed: ${error.message}`);
      }
    });
  });

  const disposableEmbeddings = vscode.commands.registerCommand('context-engine.indexWithEmbeddings', () => {
    return vscode.commands.executeCommand('context-engine.index', { withEmbeddings: true });
  });

  context.subscriptions.push(disposable, disposableEmbeddings);
}
```

## File: context-engine-vscode/src/commands/queryContext.ts

### context-engine-vscode.src.commands.queryContext.registerQueryContext (lines 10-70)
```typescript
async function registerQueryContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.query', async () => {
    const editor = vscode.window.activeTextEditor;
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    // 1. Get query text (selection or input box)
    let query = editor?.document.getText(editor.selection);
    if (!query || query.trim() === '') {
      query = await vscode.window.showInputBox({
        prompt: 'Enter your code query',
        placeHolder: 'e.g., How is auth handled?'
      });
    }

    if (!query) return;

    // 2. Determine anchor file (current file)
    const activeFile = editor?.document.uri.fsPath;
    const args = ['query', query];
    if (activeFile) {
      args.push('--file', activeFile);
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Querying Context...",
    }, async () => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });

        // 3. Handle result options
        const action = await vscode.window.showQuickPick(
          ['Copy to Clipboard', 'Open in Panel', 'Insert at Cursor'],
          { placeHolder: 'Query complete! What would you like to do?' }
        );

        if (action === 'Copy to Clipboard') {
          await vscode.env.clipboard.writeText(result.stdout);
          vscode.window.showInformationMessage('Context copied to clipboard.');
        } else if (action === 'Open in Panel') {
          ContextPanel.show(result.stdout);
        } else if (action === 'Insert at Cursor' && editor) {
          editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, result.stdout);
          });
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Query failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
```

## File: context-engine-vscode/src/engine/installer.ts

### context-engine-vscode.src.engine.installer.checkCliInstallation (lines 8-33)
```typescript
async function checkCliInstallation(): Promise<boolean> {
    try {
        // Run help to check if binary is accessible
        await runEngine(['--help'], process.cwd());
        return true;
    } catch (error) {
        const installAction = 'Install Now';
        const setPathAction = 'Set Path';
        
        const result = await vscode.window.showErrorMessage(
            'Context Engine CLI not found. Please install it globally or set the executable path in settings.',
            installAction,
            setPathAction
        );

        if (result === installAction) {
            const terminal = vscode.window.createTerminal('Install Context Engine');
            terminal.show();
            terminal.sendText('npm install -g context-engine');
        } else if (result === setPathAction) {
            vscode.commands.executeCommand('workbench.action.openSettings', 'context-engine.cliPath');
        }
        
        return false;
    }
}
```

## File: context-engine-vscode/src/engine/runner.ts

### context-engine-vscode.src.engine.runner.execAsync (lines 7-7)
```typescript
const execAsync = promisify(exec);
```

### context-engine-vscode.src.engine.runner.RunResult (lines 9-12)
```typescript
interface RunResult {
  stdout: string;
  stderr: string;
}
```

### context-engine-vscode.src.engine.runner.runEngine (lines 18-56)
```typescript
async function runEngine(
  args: string[],
  cwd: string,
  onStderr?: (line: string) => void
): Promise<RunResult> {
  const cliPath = await getCliPath(cwd);
  
  return new Promise((resolve, reject) => {
    // On Windows, we might need shell: true depending on how it's installed
    const process = spawn(cliPath, args, { cwd, shell: true });
    
    let stdout = "";
    let stderr = "";

    process.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    process.stderr.on("data", (data) => {
      const line = data.toString();
      stderr += line;
      if (onStderr) {
        onStderr(line);
      }
    });

    process.on("close", (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        reject(new Error(`Context Engine CLI failed with code ${code}\n${stderr}`));
      }
    });

    process.on("error", (err) => {
      reject(new Error(`Failed to start Context Engine CLI: ${err.message}`));
    });
  });
}
```

### context-engine-vscode.src.engine.runner.getCliPath (lines 62-78)
```typescript
async function getCliPath(workspaceRoot: string): Promise<string> {
  // 1. Check settings
  const config = vscode.workspace.getConfiguration("context-engine");
  const settingsPath = config.get<string>("cliPath");
  if (settingsPath && settingsPath !== "context-engine") {
    return settingsPath;
  }

  // 2. Check local node_modules
  const localBin = path.join(workspaceRoot, "node_modules", ".bin", "context-engine");
  if (await fileExists(localBin)) {
    return localBin;
  }

  // 3. Fallback to system PATH (default)
  return "context-engine";
}
```

### context-engine-vscode.src.engine.runner.fileExists (lines 80-87)
```typescript
async function fileExists(filePath: string): Promise<boolean> {
  try {
    await vscode.workspace.fs.stat(vscode.Uri.file(filePath));
    return true;
  } catch {
    return false;
  }
}
```

## File: context-engine-vscode/src/extension.ts

### context-engine-vscode.src.extension.outputChannel (lines 9-9)
```typescript
let outputChannel: vscode.OutputChannel;
```

### context-engine-vscode.src.extension.statusBar (lines 10-10)
```typescript
let statusBar: StatusBarProvider;
```

### context-engine-vscode.src.extension.activate (lines 12-44)
```typescript
async function activate(context: vscode.ExtensionContext) {
  // Output Channel
  outputChannel = vscode.window.createOutputChannel('Context Engine');
  context.subscriptions.push(outputChannel);

  // Status Bar
  statusBar = new StatusBarProvider(context);

  console.log('AI Context Generator is now active!');

  // CLI Installer Check
  const isInstalled = await checkCliInstallation();
  if (isInstalled) {
    outputChannel.appendLine('✓ Context Engine CLI detected and ready.');
    
    // Initial State Check
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (workspaceFolders) {
      const dbPath = path.join(workspaceFolders[0].uri.fsPath, '.context-engine');
      try {
        await vscode.workspace.fs.stat(vscode.Uri.file(dbPath));
        statusBar.updateState('Ready');
      } catch {
        statusBar.updateState('Not Indexed');
      }
    }
  }

  // Register All Commands
  await registerIndexProject(context);
  await registerGenerateContext(context);
  await registerQueryContext(context);
}
```

### context-engine-vscode.src.extension.getOutputChannel (lines 46-48)
```typescript
function getOutputChannel(): vscode.OutputChannel {
	return outputChannel;
}
```

### context-engine-vscode.src.extension.getStatusBar (lines 50-52)
```typescript
function getStatusBar(): StatusBarProvider {
  return statusBar;
}
```

### context-engine-vscode.src.extension.deactivate (lines 54-54)
```typescript
function deactivate() {}
```

## File: context-engine-vscode/src/providers/contextPanel.ts

### context-engine-vscode.src.providers.contextPanel.ContextPanel (lines 3-119)
```typescript
Class: ContextPanel
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.currentPanel (lines 4-4)
```typescript
public static currentPanel: ContextPanel | undefined
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._panel (lines 5-5)
```typescript
private readonly _panel: vscode.WebviewPanel
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._disposables (lines 6-6)
```typescript
private _disposables: vscode.Disposable[] = []
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.constructor (lines 8-13)
```typescript
private constructor(panel: vscode.WebviewPanel, context: string) {
    this._panel = panel;
    this._update(context);

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.show (lines 15-37)
```typescript
public static show(context: string) {
    const column = vscode.window.activeTextEditor
      ? vscode.window.activeTextEditor.viewColumn
      : undefined;

    if (ContextPanel.currentPanel) {
      ContextPanel.currentPanel._panel.reveal(column);
      ContextPanel.currentPanel._update(context);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      'contextPanel',
      'Context Output',
      vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
      }
    );

    ContextPanel.currentPanel = new ContextPanel(panel, context);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._update (lines 39-41)
```typescript
private _update(context: string) {
    this._panel.webview.html = this._getHtmlForWebview(context);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.dispose (lines 43-52)
```typescript
public dispose() {
    ContextPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) {
        x.dispose();
      }
    }
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._getHtmlForWebview (lines 54-118)
```typescript
private _getHtmlForWebview(content: string) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: var(--vscode-font-family);
            color: var(--vscode-editor-foreground);
            background-color: var(--vscode-editor-background);
            padding: 20px;
            line-height: 1.6;
          }
          pre {
            background-color: var(--vscode-textPreformat-background);
            color: var(--vscode-textPreformat-foreground);
            padding: 15px;
            border-radius: 6px;
            overflow-x: auto;
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: var(--vscode-editor-font-family);
            font-size: var(--vscode-editor-font-size);
          }
          .toolbar {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            position: sticky;
            top: 0;
            background: var(--vscode-editor-background);
            padding: 10px 0;
            border-bottom: 1px solid var(--vscode-panel-border);
          }
          button {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 6px 12px;
            cursor: pointer;
            border-radius: 2px;
          }
          button:hover {
            background: var(--vscode-button-hoverBackground);
          }
        </style>
      </head>
      <body>
        <div class="toolbar">
          <button onclick="copyContent()">Copy All</button>
        </div>
        <pre id="content">${content}</pre>
        <script>
          const vscode = acquireVsCodeApi();
          function copyContent() {
            const text = document.getElementById('content').innerText;
            navigator.clipboard.writeText(text);
            // Optionally notify VS Code
          }
        </script>
      </body>
      </html>
    `;
  }
```

## File: context-engine-vscode/src/providers/statusBar.ts

### context-engine-vscode.src.providers.statusBar.StatusBarProvider (lines 4-44)
```typescript
Class: StatusBarProvider
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider._statusBarItem (lines 5-5)
```typescript
private _statusBarItem: vscode.StatusBarItem
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider.constructor (lines 7-14)
```typescript
constructor(context: vscode.ExtensionContext) {
    this._statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    this._statusBarItem.command = 'context-engine.index';
    context.subscriptions.push(this._statusBarItem);
    
    this.updateState('Not Indexed');
    this._setupWatcher();
  }
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider.updateState (lines 16-35)
```typescript
public updateState(state: 'Ready' | 'Stale' | 'Not Indexed') {
    switch (state) {
      case 'Ready':
        this._statusBarItem.text = `$(database) Context Engine: Ready`;
        this._statusBarItem.tooltip = 'Project is indexed and up to date';
        this._statusBarItem.backgroundColor = undefined;
        break;
      case 'Stale':
        this._statusBarItem.text = `$(warning) Context Engine: Stale`;
        this._statusBarItem.tooltip = 'Files have changed. Click to re-index.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        break;
      case 'Not Indexed':
        this._statusBarItem.text = `$(x) Context Engine: Not Indexed`;
        this._statusBarItem.tooltip = 'No index found. Click to index project.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        break;
    }
    this._statusBarItem.show();
  }
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider._setupWatcher (lines 37-43)
```typescript
private _setupWatcher() {
    const watcher = vscode.workspace.createFileSystemWatcher('**/*.{ts,js,py,rs}');
    
    watcher.onDidChange(() => this.updateState('Stale'));
    watcher.onDidCreate(() => this.updateState('Stale'));
    watcher.onDidDelete(() => this.updateState('Stale'));
  }
```

## File: scratch/listModels.ts

### scratch.listModels.genAI (lines 4-4)
```typescript
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
```

### scratch.listModels.listModels (lines 6-14)
```typescript
async function listModels() {
  const models = await genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy model to get list
  // Wait, the SDK doesn't have a direct listModels method on the client instance the same way Python does.
  // We use the REST API or the generativeAI object's fetch method.
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
}
```

## File: scratch/testChunker.ts

### scratch.testChunker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testChunker.exampleFile (lines 6-11)
```typescript
const exampleFile = {
  absolutePath: path.resolve(__dirname, "../scratch/testClass.ts"),
  relativePath: "scratch/testClass.ts",
  language: "typescript",
  hash: "dummy",
};
```

### scratch.testChunker.test (lines 13-24)
```typescript
async function test() {
  console.log(`Chunking ${exampleFile.relativePath}...`);
  const { chunks, refs } = await chunkFile(exampleFile);
  console.log(`Found ${chunks.length} chunks and ${refs.length} refs.`);
  
  chunks.forEach(c => {
    console.log(`\n--- Chunk: ${c.fqn} [${c.chunkLevel}] ---`);
    console.log(`Type: ${c.chunkType}`);
    console.log(`Lines: ${c.startLine}-${c.endLine}`);
    console.log(`Summary/Text: ${c.rawText.substring(0, 200)}...`);
  });
}
```

## File: scratch/testClass.ts

### scratch.testClass.TestClass (lines 4-16)
```typescript
Class: TestClass
Inheritance: 
Docstring: /**
 * This is a test class
 */
Methods:

```

### scratch.testClass.TestClass.constructor (lines 5-7)
```typescript
constructor(public name: string) {
    super();
  }
```

### scratch.testClass.TestClass.testMethod (lines 12-15)
```typescript
public testMethod(arg: string): number {
    console.log(this.name, arg);
    return 42;
  }
```

### scratch.testClass.standalone (lines 18-20)
```typescript
function standalone() {
  return "hello";
}
```

## File: scratch/testGrammars.ts

### scratch.testGrammars.parser (lines 9-9)
```typescript
const parser = new Parser();
```

## File: scratch/testHNSW.ts

### scratch.testHNSW.index (lines 4-4)
```typescript
const index = new hnswlib.HierarchicalNSW("ip", 768);
```

### scratch.testHNSW.v1 (lines 8-8)
```typescript
const v1 = new Array(768).fill(0).map(() => Math.random());
```

## File: scratch/testProject.ts

### scratch.testProject.__dirname (lines 11-11)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testProject.rootDir (lines 14-16)
```typescript
const rootDir = process.argv[2] 
  ? path.resolve(process.argv[2]) 
  : path.resolve(__dirname, "..");
```

### scratch.testProject.testProject (lines 18-74)
```typescript
async function testProject() {
  console.log(chalk.bold.blue(`\n=== Testing AI Context Generator Pipeline on ${path.basename(rootDir)} ===`));
  console.log(chalk.dim(`Project Root: ${rootDir}\n`));

  // 1. Walk the project
  console.log(chalk.cyan(`Step 1: Walking project...`));
  const files = await walkProject(rootDir);
  console.log(chalk.green(`✓ Found ${files.length} source files.\n`));

  const symbolTable = new SymbolTable();
  const graphStore = new GraphStore();
  graphStore.clear();

  const allChunks = [];
  const allRefs = [];

  // 2. Chunk each file
  console.log(chalk.cyan(`Step 2: Parsing and Chunking...`));
  
  for (const file of files) {
    process.stdout.write(chalk.dim(`  Processing ${file.relativePath}... `));
    try {
      const { chunks, refs } = await chunkFile(file);
      allChunks.push(...chunks);
      allRefs.push(...refs);
      
      for (const chunk of chunks) {
        symbolTable.addChunk(chunk);
      }
      
      console.log(chalk.green(`${chunks.length} chunks`));
    } catch (error) {
      console.log(chalk.red(`FAILED`));
      console.error(error);
    }
  }

  // 3. Resolve Edges
  console.log(chalk.cyan(`\nStep 3: Resolving Edges...`));
  const resolver = new EdgeResolver(symbolTable);
  const edges = resolver.resolveEdges(allRefs, allChunks);
  console.log(chalk.green(`✓ Resolved ${edges.length} edges from ${allRefs.length} raw references.`));

  // 4. Persistence
  console.log(chalk.cyan(`\nStep 4: Persisting to SQLite...`));
  graphStore.insertChunks(allChunks);
  graphStore.insertEdges(edges);
  graphStore.insertUnresolvedRefs(allRefs.filter(r => !edges.find(e => e.fromChunkId === r.fromChunkId && e.toChunkId === r.rawReference))); // Simplified
  console.log(chalk.green(`✓ Data saved to .context-engine/graph.db`));

  console.log(chalk.bold.blue(`\n=== Summary ===`));
  console.log(`Total Files indexed: ${files.length}`);
  console.log(`Total Semantic Chunks: ${allChunks.length}`);
  console.log(`Total Resolved Edges: ${edges.length}`);
  console.log(`Total Unresolved Refs: ${allRefs.length - edges.length}`);
  console.log(chalk.bold.green(`\nPipeline test successful! ready for Phase 5 (Embeddings).\n`));
}
```

## File: scratch/testWalker.ts

### scratch.testWalker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testWalker.rootDir (lines 6-6)
```typescript
const rootDir = path.resolve(__dirname, "..");
```

### scratch.testWalker.test (lines 8-15)
```typescript
async function test() {
  console.log(`Walking project in ${rootDir}...`);
  const files = await walkProject(rootDir);
  console.log(`Found ${files.length} new/changed source files:`);
  files.forEach(f => {
    console.log(` - [${f.language}] ${f.relativePath} (${f.hash})`);
  });
}
```

## File: scripts/eval.ts

### scripts.eval.GoldenQuery (lines 6-9)
```typescript
interface GoldenQuery {
  query: string;
  expectedChunkIds: string[];
}
```

### scripts.eval.GOLDEN_SET (lines 11-21)
```typescript
const GOLDEN_SET: GoldenQuery[] = [
  {
    query: "How do I calculate file hashes?",
    expectedChunkIds: ["src.utils.hasher.computeHash"], // Simplified: using FQNs as a proxy for IDs for readability
  },
  {
    query: "How does the file walker handle ignoring files?",
    expectedChunkIds: ["src.walker.fileWalker.walkProject", "src.walker.fileWalker.DEFAULT_IGNORE"],
  },
  // ... Imagine 25-30 more here
];
```

### scripts.eval.runEval (lines 23-70)
```typescript
async function runEval() {
  const rootDir = process.cwd();
  const config = await loadConfig(rootDir);
  const db = new Database(".context-engine/graph.db");

  console.log(chalk.bold.blue("\n=== Starting Retrieval Evaluation ===\n"));

  let totalRecall = 0;

  for (const item of GOLDEN_SET) {
    console.log(`Query: "${item.query}"`);
    
    // We need to resolve FQNs to IDs for the eval
    const expectedIds = item.expectedChunkIds.map(fqn => {
      const row = db.prepare("SELECT id FROM chunks WHERE fqn = ?").get(fqn) as any;
      return row ? row.id : fqn;
    });

    const context = await retrieveContext(item.query, {
      tokenBudget: 16000,
      topK: 20,
      weights: config.scoringWeights!,
    }, db);

    // Check if expected IDs/FQNs appear in the context
    // This is a bit coarse (string matching) but works for a quick eval
    let foundCount = 0;
    for (const fqn of item.expectedChunkIds) {
      if (context.includes(fqn)) {
        foundCount++;
      }
    }

    const recall = foundCount / item.expectedChunkIds.length;
    totalRecall += recall;

    console.log(`  Recall: ${(recall * 100).toFixed(1)}% (${foundCount}/${item.expectedChunkIds.length})`);
  }

  const meanRecall = (totalRecall / GOLDEN_SET.length) * 100;
  console.log(chalk.bold.green(`\nMean Recall: ${meanRecall.toFixed(1)}%`));
  
  if (meanRecall >= 85) {
    console.log(chalk.bold.green("Result: PASS (Target > 85%)"));
  } else {
    console.log(chalk.bold.yellow("Result: FAIL (Target > 85%) - Tuning needed."));
  }
}
```

## File: src/cli/commands/generate.ts

### src.cli.commands.generate.registerGenerateCommand (lines 9-45)
```typescript
function registerGenerateCommand(program: Command) {
  program
    .command("generate [rootDir]")
    .description("Generate CODEBASE.md context file")
    .option("--output <path>", "Output file path")
    .option("--compact", "Force compact mode (containers only)")
    .option("--full", "Force full mode regardless of token count")
    .option("--budget <tokens>", "Token threshold for auto-compact", "80000")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const config = await loadConfig(rootDir);
      
      const outputPath = options.output || config.outputFile || "CODEBASE.md";
      const budget = parseInt(options.budget || config.budget);
      const mode = options.compact ? "compact" : (options.full ? "full" : "auto");

      console.error(chalk.cyan(`Generating context to ${outputPath}...`));
      
      const result = await generateFullContext(
        path.join(rootDir, ".context-engine/graph.db"),
        path.join(rootDir, outputPath),
        budget,
        mode
      );

      console.error(chalk.green(`✓ Context generated successfully.`));
      console.error(`- Tokens: ${result.tokens}`);
      console.error(`- Mode: ${result.mode}`);

      // 9.5 Token Efficiency
      const db = new Database(path.join(rootDir, ".context-engine/graph.db"));
      const allChunks = db.prepare("SELECT raw_text FROM chunks").all() as { raw_text: string }[];
      const totalSourceTokens = allChunks.reduce((sum, c) => sum + countTokens(c.raw_text), 0);
      const efficiency = ((result.tokens / totalSourceTokens) * 100).toFixed(1);
      console.error(`- Efficiency: ${efficiency}% of total indexed code`);
    });
}
```

## File: src/cli/commands/index.ts

### src.cli.commands.index.registerIndexCommand (lines 13-99)
```typescript
function registerIndexCommand(program: Command) {
  program
    .command("index [rootDirs...]")
    .description("Index one or more codebases into a unified store")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirs, options) => {
      const roots = rootDirs.length > 0 ? rootDirs.map(r => path.resolve(r)) : [process.cwd()];
      const start = Date.now();
      
      // Use the first root as the primary project root for storing metadata
      const primaryRoot = roots[0];
      const config = await loadConfig(primaryRoot);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(primaryRoot, apiKey);
        }
      }

      console.error(chalk.cyan(`Indexing ${roots.length} root(s)...`));
      
      const allFiles = [];
      for (const root of roots) {
        const files = await walkProject(root);
        allFiles.push(...files);
      }
      
      console.error(chalk.green(`✓ Found ${allFiles.length} changed files across all roots.`));

      const symbolTable = new SymbolTable();
      const dbPath = path.join(primaryRoot, ".context-engine/graph.db");
      const graphStore = new GraphStore(dbPath);
      const allChunks = [];
      const allRefs = [];

      // 2. Parse & Chunk
      for (const file of allFiles) {
        const { chunks, refs } = await chunkFile(file);
        allChunks.push(...chunks);
        allRefs.push(...refs);
        for (const chunk of chunks) {
          symbolTable.addChunk(chunk);
        }
      }

      // 3. Resolve Graph
      const resolver = new EdgeResolver(symbolTable);
      const edges = resolver.resolveEdges(allRefs, allChunks);
      
      graphStore.insertChunks(allChunks);
      graphStore.insertEdges(edges);
      graphStore.insertUnresolvedRefs(allRefs);

      // 4. Embeddings
      let embeddingCount = 0;
      if (options.withEmbeddings) {
        console.error(chalk.cyan("Generating embeddings..."));
        const embeddings = await embedChunks(allChunks);
        embeddingCount = embeddings.length;
        const vectorStore = new VectorStore(1000000, primaryRoot);
        await vectorStore.init();
        await vectorStore.addChunks(embeddings);
        await vectorStore.save();
      }

      // 5. Manifest update (Simplified for multi-root: manifest in primaryRoot only)
      const manifest = { files: {} as Record<string, string> };
      for (const file of allFiles) {
        manifest.files[file.relativePath] = file.hash;
      }
      await saveManifest(primaryRoot, manifest);

      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.error(chalk.bold.green("\nIndex Summary:"));
      console.error(`- Roots indexed: ${roots.length}`);
      console.error(`- Files scanned: ${allFiles.length}`);
      console.error(`- Chunks extracted: ${allChunks.length}`);
      console.error(`- Graph edges built: ${edges.length}`);
      if (options.withEmbeddings) console.error(`- Embeddings generated: ${embeddingCount}`);
      console.error(`- Time taken: ${duration}s`);
    });
}
```

## File: src/cli/commands/query.ts

### src.cli.commands.query.registerQueryCommand (lines 8-65)
```typescript
function registerQueryCommand(program: Command) {
  program
    .command("query <query>")
    .description("Retrieve relevant context for a query")
    .option("--file <path>", "Anchor retrieval to a specific file")
    .option("--budget <tokens>", "Token budget for assembled context", "16000")
    .option("--top-k <n>", "Number of vector search candidates", "20")
    .option("--format <fmt>", "Output format: text or json", "text")
    .action(async (query, options) => {
      const rootDir = process.cwd();
      const config = await loadConfig(rootDir);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(rootDir, apiKey);
        }
      }

      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const db = new Database(dbPath);

      const queryOptions = {
        tokenBudget: parseInt(options.budget || config.queryBudget),
        topK: parseInt(options.topK || config.topK),
        anchorFile: options.file,
        weights: config.scoringWeights!,
      };

      try {
        const context = await retrieveContext(query, queryOptions, db, rootDir);
        if (options.format === "json") {
          console.log(JSON.stringify({ query, context }));
        } else {
          console.log(context);
          
          // 9.5 Token Efficiency
          const { countTokens } = await import("../../utils/tokenCounter.js");
          const retrievalTokens = countTokens(context);
          const outputPath = path.join(rootDir, config.outputFile || "CODEBASE.md");
          try {
            const staticContent = await fs.readFile(outputPath, "utf-8");
            const staticTokens = countTokens(staticContent);
            const efficiency = ((retrievalTokens / staticTokens) * 100).toFixed(1);
            process.stderr.write(`- Retrieval Efficiency: ${efficiency}% of static context (${retrievalTokens} / ${staticTokens} tokens)\n`);
          } catch {
            process.stderr.write(`- Retrieval Tokens: ${retrievalTokens}\n`);
          }
        }
      } catch (error) {
        process.stderr.write(`Query failed: ${error}\n`);
        process.exit(1);
      }
    });
}
```

## File: src/cli/commands/viz.ts

### src.cli.commands.viz.registerVizCommand (lines 7-98)
```typescript
function registerVizCommand(program: Command) {
  program
    .command("viz [rootDir]")
    .description("Generate a high-level architectural diagram")
    .option("--output <path>", "Output file path (default: ARCHITECTURE.md or .html)")
    .option("--html", "Generate a standalone HTML visualization")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const isHtml = options.html;
      const defaultExt = isHtml ? "html" : "md";
      const outputPath = path.join(rootDir, options.output || `ARCHITECTURE.${defaultExt}`);

      if (!(await fs.access(dbPath).then(() => true).catch(() => false))) {
        console.error(chalk.red("Error: Graph database not found. Run 'index' first."));
        process.exit(1);
      }

      const db = new Database(dbPath);
      console.error(chalk.cyan("Generating architectural visualization..."));

      const files = db.prepare("SELECT DISTINCT file_path FROM chunks").all() as { file_path: string }[];
      
      const fileEdges = db.prepare(`
        SELECT DISTINCT 
          c1.file_path as from_file, 
          c2.file_path as to_file
        FROM edges e
        JOIN chunks c1 ON e.from_chunk_id = c1.id
        JOIN chunks c2 ON e.to_chunk_id = c2.id
        WHERE c1.file_path != c2.file_path
      `).all() as { from_file: string; to_file: string }[];

      let mermaidText = "graph LR\n";
      mermaidText += "    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px,color:#333,font-size:12px;\n";
      mermaidText += "    classDef source fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#01579b,font-weight:bold;\n";
      mermaidText += "    classDef component fill:#fff3e0,stroke:#e65100,stroke-width:2px,color:#e65100;\n\n";

      const fileIdMap = new Map<string, string>();
      files.forEach((f, i) => {
        const id = `file_${i}`;
        fileIdMap.set(f.file_path, id);
        let style = ":::source";
        if (f.file_path.includes("component") || f.file_path.includes("ui")) style = ":::component";
        mermaidText += `    ${id}["${f.file_path}"]${style}\n`;
      });

      fileEdges.forEach(edge => {
        const fromId = fileIdMap.get(edge.from_file);
        const toId = fileIdMap.get(edge.to_file);
        if (fromId && toId) {
          mermaidText += `    ${fromId} --> ${toId}\n`;
        }
      });

      let finalOutput = "";
      if (isHtml) {
        finalOutput = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Codebase Architecture - ${path.basename(rootDir)}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f8f9fa; margin: 0; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        h1 { color: #2d3436; text-align: center; margin-bottom: 40px; }
        .mermaid { display: flex; justify-content: center; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Project Architecture</h1>
        <pre class="mermaid">
${mermaidText}
        </pre>
    </div>
    <script type="module">
        import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
        mermaid.initialize({ startOnLoad: true, theme: 'neutral' });
    </script>
</body>
</html>`;
      } else {
        finalOutput = `# Project Architecture\n\n\`\`\`mermaid\n${mermaidText}\`\`\``;
      }

      await fs.writeFile(outputPath, finalOutput, "utf-8");
      console.error(chalk.green(`✓ Visualization generated to ${outputPath}`));
    });
}
```

## File: src/cli/commands/watch.ts

### src.cli.commands.watch.registerWatchCommand (lines 10-46)
```typescript
function registerWatchCommand(program: Command) {
  program
    .command("watch [rootDir]")
    .description("Watch the project and re-index on changes")
    .option("--with-embeddings", "Update embeddings on file changes")
    .option("--regen-threshold <n>", "Changed files to trigger regen", "5")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      console.error(chalk.cyan(`Watching ${rootDir} for changes...`));

      const watcher = chokidar.watch(rootDir, {
        ignored: /node_modules|\.git|\.next|dist|build|out/,
        persistent: true,
        ignoreInitial: true,
      });

      let changedCount = 0;
      const threshold = parseInt(options.regenThreshold);

      watcher.on("change", async (filePath) => {
        const relativePath = path.relative(rootDir, filePath);
        console.error(chalk.dim(`File changed: ${relativePath}`));
        
        // Quick re-index logic
        // For simplicity in this CLI stub, we just log it.
        // In a real implementation we'd call the index logic for this single file.
        changedCount++;
        
        if (changedCount >= threshold) {
          console.error(chalk.yellow(`Threshold reached (${threshold} files). Recommendation: Run 'generate' command.`));
          changedCount = 0;
        }
      });

      watcher.on("error", (error) => console.error(chalk.red(`Watcher error: ${error}`)));
    });
}
```

## File: src/cli/index.ts

### src.cli.index.pkg (lines 11-11)
```typescript
const pkg = JSON.parse(await fs.readFile(new URL("../../package.json", import.meta.url), "utf-8"));
```

### src.cli.index.program (lines 13-13)
```typescript
const program = new Command();
```

## File: src/embeddings/geminiClient.ts

### src.embeddings.geminiClient.genAI (lines 5-5)
```typescript
let genAI: GoogleGenerativeAI | null = null;
```

### src.embeddings.geminiClient.model (lines 6-6)
```typescript
let model: GenerativeModel | null = null;
```

### src.embeddings.geminiClient.getClient (lines 8-15)
```typescript
function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!genAI || !model) {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });
  }
  return { genAI, model };
}
```

### src.embeddings.geminiClient.retryWithBackoff (lines 18-29)
```typescript
async function retryWithBackoff<T>(fn: () => Promise<T>, retries = 3, delay = 2000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.status >= 500)) {
      console.warn(`Gemini API error ${error.status}. Retrying in ${delay / 1000}s...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryWithBackoff(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}
```

### src.embeddings.geminiClient.requestTimestamps (lines 32-32)
```typescript
let requestTimestamps: number[] = [];
```

### src.embeddings.geminiClient.rateLimit (lines 34-49)
```typescript
async function rateLimit() {
  const now = Date.now();
  requestTimestamps = requestTimestamps.filter(t => now - t < 60000);

  if (requestTimestamps.length >= 100) {
    const oldest = requestTimestamps[0]!;
    const waitTime = 60000 - (now - oldest);
    if (waitTime > 0) {
      console.log(`Rate limit reached. Sleeping for ${Math.ceil(waitTime / 1000)}s...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    return rateLimit();
  }

  requestTimestamps.push(Date.now());
}
```

### src.embeddings.geminiClient.normalize (lines 51-55)
```typescript
function normalize(vector: number[]): number[] {
  const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (norm === 0) return vector;
  return vector.map(val => val / norm);
}
```

### src.embeddings.geminiClient.embedChunks (lines 57-89)
```typescript
async function embedChunks(chunks: Chunk[]): Promise<EmbeddedChunk[]> {
  const { model } = getClient();
  const results: EmbeddedChunk[] = [];
  const batchSize = 100;

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    await rateLimit();

    try {
      const response = await retryWithBackoff(() => model.batchEmbedContents({
        requests: batch.map(chunk => ({
          content: { role: "user", parts: [{ text: chunk.rawText }] },
          taskType: "RETRIEVAL_DOCUMENT" as any,
          title: chunk.fqn,
        })),
      }));

      if (response.embeddings) {
        response.embeddings.forEach((emb, index) => {
          results.push({
            chunkId: batch[index]!.id,
            vector: normalize(emb.values),
          });
        });
      }
    } catch (error) {
      console.error("Embedding batch failed comprehensively:", error);
    }
  }

  return results;
}
```

### src.embeddings.geminiClient.EmbeddedChunk (lines 91-94)
```typescript
interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}
```

### src.embeddings.geminiClient.embedQuery (lines 96-106)
```typescript
async function embedQuery(query: string): Promise<number[]> {
  const { model } = getClient();
  await rateLimit();

  const response = await retryWithBackoff(() => model.embedContent({
    content: { role: "user", parts: [{ text: query }] },
    taskType: "RETRIEVAL_QUERY" as any,
  }));

  return normalize(response.embedding.values);
}
```

## File: src/embeddings/hnswIndex.ts

### src.embeddings.hnswIndex.DIMENSION (lines 6-6)
```typescript
const DIMENSION = 3072;
```

### src.embeddings.hnswIndex.VectorMeta (lines 8-12)
```typescript
interface VectorMeta {
  labels: Record<number, string>; // label -> chunkId
  chunkIdToLabel: Record<string, number>; // chunkId -> label
  nextLabel: number;
}
```

### src.embeddings.hnswIndex.VectorStore (lines 14-106)
```typescript
Class: VectorStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.embeddings.hnswIndex.VectorStore.index (lines 15-15)
```typescript
private index: hnswlib.HierarchicalNSW
```

### src.embeddings.hnswIndex.VectorStore.meta (lines 16-16)
```typescript
private meta: VectorMeta
```

### src.embeddings.hnswIndex.VectorStore.indexPath (lines 17-17)
```typescript
private indexPath: string
```

### src.embeddings.hnswIndex.VectorStore.metaPath (lines 18-18)
```typescript
private metaPath: string
```

### src.embeddings.hnswIndex.VectorStore.constructor (lines 20-30)
```typescript
constructor(maxElements: number = 1000000, rootDir: string = ".") {
    this.indexPath = path.join(rootDir, ".context-engine/vectors.bin");
    this.metaPath = path.join(rootDir, ".context-engine/vectors_meta.json");
    
    this.index = new hnswlib.HierarchicalNSW("ip", DIMENSION);
    this.meta = {
      labels: {},
      chunkIdToLabel: {},
      nextLabel: 0,
    };
  }
```

### src.embeddings.hnswIndex.VectorStore.init (lines 35-48)
```typescript
public async init() {
    try {
      if (await this.exists(this.indexPath)) {
        await this.index.readIndex(this.indexPath);
        const metaContent = await fs.readFile(this.metaPath, "utf-8");
        this.meta = JSON.parse(metaContent);
      } else {
        this.index.initIndex(1000000);
      }
    } catch (error) {
      console.warn("Failed to load existing index, initializing new one.", error);
      this.index.initIndex(1000000);
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.exists (lines 50-57)
```typescript
private async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.addChunks (lines 62-75)
```typescript
public async addChunks(embeddedChunks: EmbeddedChunk[]) {
    for (const ec of embeddedChunks) {
      if (this.meta.chunkIdToLabel[ec.chunkId] !== undefined) {
        const oldLabel = this.meta.chunkIdToLabel[ec.chunkId]!;
        this.index.markDelete(oldLabel);
      }

      const label = this.meta.nextLabel++;
      this.index.addPoint(ec.vector, label);
      
      this.meta.labels[label] = ec.chunkId;
      this.meta.chunkIdToLabel[ec.chunkId] = label;
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.removeChunks (lines 77-86)
```typescript
public removeChunks(chunkIds: string[]) {
    for (const id of chunkIds) {
      const label = this.meta.chunkIdToLabel[id];
      if (label !== undefined) {
        this.index.markDelete(label);
        delete this.meta.labels[label];
        delete this.meta.chunkIdToLabel[id];
      }
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.save (lines 88-94)
```typescript
public async save() {
    const dir = path.dirname(this.indexPath);
    await fs.mkdir(dir, { recursive: true });
    
    await this.index.writeIndex(this.indexPath);
    await fs.writeFile(this.metaPath, JSON.stringify(this.meta, null, 2), "utf-8");
  }
```

### src.embeddings.hnswIndex.VectorStore.search (lines 96-105)
```typescript
public search(queryVector: number[], k: number = 10) {
    if (this.meta.nextLabel === 0) {
      return [];
    }
    const results = this.index.searchKnn(queryVector, k);
    return results.neighbors.map((label, i) => ({
      chunkId: this.meta.labels[label],
      score: results.distances[i],
    }));
  }
```

## File: src/generator/fileGenerator.ts

### src.generator.fileGenerator.generateFullContext (lines 9-52)
```typescript
async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  // For token counting we still need the content in memory for now, 
  // but we write it out efficiently.
  let contentBuffer = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  const stream = fs.createWriteStream(outputPath);
  stream.write("# Project Context\n\n");

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    let fileHeader = `## File: ${filePath}\n\n`;
    stream.write(fileHeader);
    contentBuffer += fileHeader;

    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      let chunkContent = `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      chunkContent += "```" + c.language + "\n";
      chunkContent += c.raw_text + "\n";
      chunkContent += "```\n\n";
      
      stream.write(chunkContent);
      contentBuffer += chunkContent;
    }
  }

  stream.end();

  const tokens = countTokens(contentBuffer);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  return { tokens, mode: mode === "auto" ? "full" : mode };
}
```

## File: src/git/gitContext.ts

### src.git.gitContext.getRecentChanges (lines 6-14)
```typescript
function getRecentChanges(limit: number = 20): string[] {
  try {
    const output = execSync(`git log -n ${limit} --name-only --pretty=format:`, { encoding: "utf-8" });
    const files = output.split("\n").map(f => f.trim()).filter(Boolean);
    return Array.from(new Set(files));
  } catch (error) {
    return [];
  }
}
```

## File: src/graph/edgeResolver.ts

### src.graph.edgeResolver.EdgeResolver (lines 4-70)
```typescript
Class: EdgeResolver
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.edgeResolver.EdgeResolver.constructor (lines 5-5)
```typescript
constructor(private symbolTable: SymbolTable) {}
```

### src.graph.edgeResolver.EdgeResolver.resolveEdges (lines 10-43)
```typescript
public resolveEdges(unresolvedRefs: UnresolvedRef[], allChunks: Chunk[]): Edge[] {
    const edges: Edge[] = [];
    
    // Group chunks by file for faster per-file lookup
    const chunksByFile = new Map<string, Chunk[]>();
    for (const chunk of allChunks) {
      if (!chunksByFile.has(chunk.filePath)) chunksByFile.set(chunk.filePath, []);
      chunksByFile.get(chunk.filePath)!.push(chunk);
    }

    // Prepare a mapping of short names to list of chunk IDs globally
    const globalShortNameMap = new Map<string, string[]>();
    for (const [fqn, meta] of this.symbolTable.globalTable) {
      const shortName = fqn.split(".").pop()!;
      if (!globalShortNameMap.has(shortName)) globalShortNameMap.set(shortName, []);
      globalShortNameMap.get(shortName)!.push(meta.chunkId);
    }

    for (const ref of unresolvedRefs) {
      const fromChunk = allChunks.find(c => c.id === ref.fromChunkId);
      if (!fromChunk) continue;

      const targetId = this.resolveRef(ref, fromChunk, globalShortNameMap);
      if (targetId) {
        edges.push({
          fromChunkId: ref.fromChunkId,
          toChunkId: targetId,
          edgeType: "calls", // Default for now
        });
      }
    }

    return edges;
  }
```

### src.graph.edgeResolver.EdgeResolver.resolveRef (lines 45-69)
```typescript
private resolveRef(ref: UnresolvedRef, fromChunk: Chunk, globalShortNameMap: Map<string, string[]>): string | null {
    const raw = ref.rawReference;

    // 1. Imports (Placeholder: for now we skip complex import resolution)
    
    // 2. Per-file symbol table (internal short name match)
    const fileMap = this.symbolTable.perFileTable.get(fromChunk.filePath);
    if (fileMap && fileMap.has(raw)) {
      return fileMap.get(raw)!;
    }

    // 3. Global symbol table (direct FQN match)
    const globalMeta = this.symbolTable.globalTable.get(raw);
    if (globalMeta) {
      return globalMeta.chunkId;
    }

    // 4. Globally unique short name match
    const matches = globalShortNameMap.get(raw);
    if (matches && matches.length === 1) {
      return matches[0]!;
    }

    return null;
  }
```

## File: src/graph/graphStore.ts

### src.graph.graphStore.GraphStore (lines 6-135)
```typescript
Class: GraphStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.graphStore.GraphStore.db (lines 7-7)
```typescript
private db: Database.Database
```

### src.graph.graphStore.GraphStore.constructor (lines 9-16)
```typescript
constructor(dbPath: string = ".context-engine/graph.db") {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    this.db = new Database(dbPath);
    this.init();
  }
```

### src.graph.graphStore.GraphStore.init (lines 18-55)
```typescript
private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS chunks (
        id TEXT PRIMARY KEY,
        fqn TEXT,
        short_name TEXT,
        chunk_type TEXT,
        chunk_level TEXT,
        parent_id TEXT,
        file_path TEXT,
        start_line INTEGER,
        end_line INTEGER,
        raw_text TEXT,
        docstring TEXT,
        exported INTEGER,
        language TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_chunks_file_path ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_parent_id ON chunks(parent_id);

      CREATE TABLE IF NOT EXISTS edges (
        from_chunk_id TEXT NOT NULL,
        to_chunk_id TEXT NOT NULL,
        edge_type TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS unresolved_refs (
        chunk_id TEXT NOT NULL,
        raw_reference TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_file ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_edges_from ON edges(from_chunk_id);
      CREATE INDEX IF NOT EXISTS idx_edges_to ON edges(to_chunk_id);
    `);
  }
```

### src.graph.graphStore.GraphStore.clear (lines 60-62)
```typescript
public clear() {
    this.db.exec("DELETE FROM chunks; DELETE FROM edges; DELETE FROM unresolved_refs;");
  }
```

### src.graph.graphStore.GraphStore.insertChunks (lines 67-94)
```typescript
public insertChunks(chunks: Chunk[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO chunks (id, fqn, short_name, chunk_type, chunk_level, parent_id, file_path, start_line, end_line, raw_text, docstring, exported, language)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Chunk[]) => {
      for (const item of items) {
        insert.run(
          item.id,
          item.fqn,
          item.shortName,
          item.chunkType,
          item.chunkLevel,
          item.parentId,
          item.filePath,
          item.startLine,
          item.endLine,
          item.rawText,
          item.docstring,
          item.exported ? 1 : 0,
          item.language
        );
      }
    });

    transaction(chunks);
  }
```

### src.graph.graphStore.GraphStore.insertEdges (lines 99-112)
```typescript
public insertEdges(edges: Edge[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO edges (from_chunk_id, to_chunk_id, edge_type)
      VALUES (?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Edge[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.toChunkId, item.edgeType);
      }
    });

    transaction(edges);
  }
```

### src.graph.graphStore.GraphStore.insertUnresolvedRefs (lines 117-130)
```typescript
public insertUnresolvedRefs(refs: UnresolvedRef[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO unresolved_refs (chunk_id, raw_reference)
      VALUES (?, ?)
    `);

    const transaction = this.db.transaction((items: UnresolvedRef[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.rawReference);
      }
    });

    transaction(refs);
  }
```

### src.graph.graphStore.GraphStore.getDb (lines 132-134)
```typescript
public getDb(): Database.Database {
    return this.db;
  }
```

## File: src/graph/symbolTable.ts

### src.graph.symbolTable.SymbolMetadata (lines 3-6)
```typescript
interface SymbolMetadata {
  chunkId: string;
  filePath: string;
}
```

### src.graph.symbolTable.SymbolTable (lines 8-40)
```typescript
Class: SymbolTable
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.symbolTable.SymbolTable.globalTable (lines 10-10)
```typescript
public globalTable = new Map<string, SymbolMetadata>()
```

### src.graph.symbolTable.SymbolTable.perFileTable (lines 13-13)
```typescript
public perFileTable = new Map<string, Map<string, string>>()
```

### src.graph.symbolTable.SymbolTable.addChunk (lines 18-31)
```typescript
public addChunk(chunk: Chunk) {
    // Add to global table
    this.globalTable.set(chunk.fqn, {
      chunkId: chunk.id,
      filePath: chunk.filePath,
    });

    // Add to per-file table
    if (!this.perFileTable.has(chunk.filePath)) {
      this.perFileTable.set(chunk.filePath, new Map<string, string>());
    }
    const fileMap = this.perFileTable.get(chunk.filePath)!;
    fileMap.set(chunk.shortName, chunk.id);
  }
```

### src.graph.symbolTable.SymbolTable.clear (lines 36-39)
```typescript
public clear() {
    this.globalTable.clear();
    this.perFileTable.clear();
  }
```

## File: src/graph/traversal.ts

### src.graph.traversal.getDependencies (lines 7-47)
```typescript
function getDependencies(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      // Map DB fields to Chunk interface
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get outbound edges
      const dependencies = db.prepare(`
        SELECT to_chunk_id FROM edges 
        WHERE from_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { to_chunk_id: string }[];

      for (const dep of dependencies) {
        if (!visited.has(dep.to_chunk_id)) {
          queue.push({ id: dep.to_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.getDependents (lines 52-91)
```typescript
function getDependents(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get inbound edges
      const dependents = db.prepare(`
        SELECT from_chunk_id FROM edges 
        WHERE to_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { from_chunk_id: string }[];

      for (const dep of dependents) {
        if (!visited.has(dep.from_chunk_id)) {
          queue.push({ id: dep.from_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.mapDbRowToChunk (lines 93-109)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/parser/chunker.ts

### src.parser.chunker.parsers (lines 11-11)
```typescript
const parsers: Record<string, Parser> = {};
```

### src.parser.chunker.getParser (lines 13-37)
```typescript
function getParser(language: string): Parser | null {
  if (parsers[language]) return parsers[language];

  const parser = new Parser();
  try {
    switch (language) {
      case "typescript":
        parser.setLanguage(TS.typescript as any);
        break;
      case "tsx":
        parser.setLanguage(TS.tsx as any);
        break;
      case "python":
        parser.setLanguage(Python as any);
        break;
      default:
        return null;
    }
    parsers[language] = parser;
    return parser;
  } catch (error) {
    console.error(`Failed to load grammar for ${language}:`, error);
    return null;
  }
}
```

### src.parser.chunker.generateId (lines 39-41)
```typescript
function generateId(filePath: string, fqn: string): string {
  return createHash("md5").update(`${filePath}:${fqn}`).digest("hex");
}
```

### src.parser.chunker.chunkFile (lines 43-126)
```typescript
async function chunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  const parser = getParser(file.language);
  if (!parser) return { chunks: [], refs: [] };

  const chunks: Chunk[] = [];
  const refs: UnresolvedRef[] = [];

  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const tree = parser.parse(content);
    const root = tree.rootNode;

    const langDef = file.language === "python" ? PythonDefinition : TypeScriptDefinition;
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);

    function processNode(node: Parser.SyntaxNode, parentId: string | null, parentFQN: string) {
      const type = node.type;
      let currentChunk: Chunk | null = null;

      const isContainer = langDef.containerTypes.includes(type);
      const isMember = langDef.memberTypes.includes(type) && parentId !== null;
      const isTopLevel = langDef.topLevelTypes.includes(type) && parentId === null;

      if (isContainer || isMember || isTopLevel) {
        const fqn = langDef.getFQN(node, parentFQN);
        const id = generateId(file.relativePath, fqn);
        const shortName = node.childForFieldName("name")?.text || "anonymous";
        const docstring = langDef.getDocstring(node);
        
        let chunkType: ChunkType = "function";
        if (isContainer) chunkType = "class_container";
        else if (isMember) chunkType = "method";
        else if (type.includes("interface")) chunkType = "interface";
        else if (type.includes("type")) chunkType = "type_definition";
        else if (type.includes("import")) chunkType = "import_block";

        const chunkLevel: ChunkLevel = isMember ? "member" : (isContainer ? "container" : "top_level");

        let rawText = node.text;
        if (isContainer) {
          const extendsClause = node.namedChildren.find(c => c.type === "extends_clause")?.text || "";
          const implementsClause = node.namedChildren.find(c => c.type === "implements_clause")?.text || "";
          const inheritance = [extendsClause, implementsClause].filter(Boolean).join(" ");
          
          const methodsSummary: string[] = [];
          for (const child of node.namedChildren) {
            if (langDef.memberTypes.includes(child.type)) {
              const methodName = child.childForFieldName("name")?.text || "anonymous";
              const methodDoc = langDef.getDocstring(child);
              methodsSummary.push(`- ${methodName}${methodDoc ? `: ${methodDoc}` : ""}`);
            }
          }
          rawText = `Class: ${shortName}\nInheritance: ${inheritance}\nDocstring: ${docstring || "N/A"}\nMethods:\n${methodsSummary.join("\n")}`;
        }

        currentChunk = {
          id, fqn, shortName, chunkType, chunkLevel, parentId,
          filePath: file.relativePath,
          startLine: node.startPosition.row + 1,
          endLine: node.endPosition.row + 1,
          rawText, docstring,
          exported: true, language: file.language,
        };

        chunks.push(currentChunk);

        const nodeRefs = langDef.getReferences(node);
        nodeRefs.forEach(ref => {
          refs.push({ fromChunkId: id, rawReference: ref });
        });
      }

      for (const child of node.namedChildren) {
        processNode(child, currentChunk ? currentChunk.id : parentId, currentChunk ? currentChunk.fqn : parentFQN);
      }
    }

    processNode(root, null, fileFQNPrefix);
  } catch (error) {
    console.error(`Warning: Failed to parse ${file.relativePath}. Skipping. Error: ${error}`);
  }

  return { chunks, refs };
}
```

## File: src/parser/languages/python.ts

### src.parser.languages.python.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.python.PythonDefinition (lines 11-53)
```typescript
const PythonDefinition: LanguageDefinition = {
  name: "python",
  containerTypes: ["class_definition"],
  memberTypes: ["function_definition"], // Inside class, it's a method
  topLevelTypes: [
    "function_definition",
    "import_from_statement",
    "import_statement",
    "expression_statement", // Could be global variables
  ],
  getFQN: (node, parentFQN) => {
    const nameNode = node.childForFieldName("name");
    const name = nameNode ? nameNode.text : "anonymous";
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    // Python docstrings are usually the first string expression in the body
    const body = node.childForFieldName("body");
    if (body) {
      const firstChild = body.child(0);
      if (firstChild && firstChild.type === "expression_statement") {
        const stringNode = firstChild.child(0);
        if (stringNode && stringNode.type === "string") {
          return stringNode.text;
        }
      }
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/languages/typescript.ts

### src.parser.languages.typescript.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.typescript.TypeScriptDefinition (lines 11-65)
```typescript
const TypeScriptDefinition: LanguageDefinition = {
  name: "typescript",
  containerTypes: ["class_declaration"],
  memberTypes: ["method_definition", "public_field_definition"],
  topLevelTypes: [
    "function_declaration",
    "interface_declaration",
    "type_alias_declaration",
    "import_declaration",
    "lexical_declaration",
  ],
  getFQN: (node, parentFQN) => {
    let name = "anonymous";
    if (node.type === "lexical_declaration") {
      // Find the first variable name
      const declarator = node.namedChildren.find((c: any) => c.type === "variable_declarator");
      if (declarator) {
        name = declarator.childForFieldName("name")?.text || "anonymous";
      }
    } else {
      const nameNode = node.childForFieldName("name");
      if (nameNode) name = nameNode.text;
    }

    if (name === "anonymous") {
      name = `anonymous_${node.startPosition.row + 1}`;
    }
    
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    let target = node;
    if (node.parent && node.parent.type === "export_statement") {
      target = node.parent;
    }
    let prev = target.previousNamedSibling;
    if (prev && prev.type === "comment") {
      return prev.text;
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier" || n.type === "type_identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/symbolExtractor.ts

### src.parser.symbolExtractor.getFileFQNPrefix (lines 7-14)
```typescript
function getFileFQNPrefix(relativePath: string): string {
  const parts = relativePath.split(path.sep);
  const fileName = parts.pop() || "";
  const baseName = fileName.replace(/\.[^/.]+$/, ""); // Strip extension
  
  const fqnParts = [...parts, baseName].filter(Boolean);
  return fqnParts.join(".");
}
```

### src.parser.symbolExtractor.buildFQN (lines 19-21)
```typescript
function buildFQN(name: string, parentFQN: string): string {
  return `${parentFQN}.${name}`;
}
```

## File: src/retrieval/assembler.ts

### src.retrieval.assembler.expandGraph (lines 9-43)
```typescript
function expandGraph(
  candidates: Map<string, ScoredChunk>,
  budget: number,
  db: Database
): Map<string, ScoredChunk> {
  const edgeTypes = ["calls", "extends", "implements"] as any;
  
  for (let depth = 1; depth <= 3; depth++) {
    const currentTokens = Array.from(candidates.values()).reduce((sum, c) => sum + countTokens(c.chunk.rawText), 0);
    if (currentTokens > budget * 0.5) break;

    const proximity = depth === 1 ? 1.0 : (depth === 2 ? 0.6 : 0.3);
    const newNeighbors: Chunk[] = [];

    for (const scored of Array.from(candidates.values())) {
      newNeighbors.push(...getDependencies(scored.chunk.id, 1, edgeTypes, db));
      newNeighbors.push(...getDependents(scored.chunk.id, 1, edgeTypes, db));
    }

    for (const chunk of newNeighbors) {
      if (!candidates.has(chunk.id)) {
        candidates.set(chunk.id, {
          chunk,
          score: 0,
          vectorScore: 0,
          graphProximity: proximity,
          gitBoost: 0,
          alwaysInclude: false,
        });
      }
    }
  }

  return candidates;
}
```

### src.retrieval.assembler.assembleContext (lines 48-107)
```typescript
function assembleContext(
  sortedChunks: ScoredChunk[],
  budget: number,
  db: Database
): string {
  let currentTokens = 0;
  const included = new Map<string, Chunk>();

  // 1. Always include parents/containers first
  for (const sc of sortedChunks) {
    if (sc.alwaysInclude) {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 2. Include other chunks greedily
  for (const sc of sortedChunks) {
    if (included.has(sc.chunk.id)) continue;

    if (sc.chunk.chunkType === "class_container") {
      // If it's a container, we include it and its top 2 methods if they were found
      // For simplicity, we just include the container for now as requested
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    } else {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 3. Format as Markdown
  const filesMap = new Map<string, Chunk[]>();
  for (const chunk of Array.from(included.values())) {
    if (!filesMap.has(chunk.filePath)) filesMap.set(chunk.filePath, []);
    filesMap.get(chunk.filePath)!.push(chunk);
  }

  let output = "";
  for (const [filePath, chunks] of Array.from(filesMap.entries())) {
    output += `## File: ${filePath}\n\n`;
    for (const chunk of chunks.sort((a, b) => a.startLine - b.startLine)) {
      output += `### ${chunk.fqn} (lines ${chunk.startLine}-${chunk.endLine})\n`;
      output += "```" + chunk.language + "\n";
      output += chunk.rawText + "\n";
      output += "```\n\n";
    }
  }

  return output;
}
```

## File: src/retrieval/queryEngine.ts

### src.retrieval.queryEngine.retrieveContext (lines 12-87)
```typescript
async function retrieveContext(
  query: string,
  options: QueryOptions,
  db: Database,
  rootDir: string = "."
): Promise<string> {
  // 1. Vector Search
  const queryVector = await embedQuery(query);
  const vectorStore = new VectorStore(10000, rootDir);
  await vectorStore.init();
  const searchResults = vectorStore.search(queryVector, options.topK);

  const candidates = new Map<string, ScoredChunk>();

  // Fetch metadata from SQLite
  for (const res of searchResults) {
    if (!res.chunkId) continue;
    const chunkRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(res.chunkId) as any;
    if (chunkRow) {
      const chunk = mapDbRowToChunk(chunkRow);
      candidates.set(chunk.id, {
        chunk,
        score: 0,
        vectorScore: 1 - res.score, // HNSW distances to similarity
        graphProximity: 0,
        gitBoost: 0,
        alwaysInclude: false,
      });

      // 7.3 Parent Context Injection
      if (chunk.parentId) {
        const parentRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(chunk.parentId) as any;
        if (parentRow) {
          const parent = mapDbRowToChunk(parentRow);
          candidates.set(parent.id, {
            chunk: parent,
            score: 0,
            vectorScore: 0,
            graphProximity: 0,
            gitBoost: 0,
            alwaysInclude: true,
          });
        }
      }
    }
  }

  // 7.4 Adaptive Graph Expansion
  expandGraph(candidates, options.tokenBudget, db);

  // 7.5 Git Priority Boost
  const recentFiles = new Set(getRecentChanges());
  for (const sc of Array.from(candidates.values())) {
    if (recentFiles.has(sc.chunk.filePath)) {
      sc.gitBoost = 0.5;
    }
    if (options.anchorFile && sc.chunk.filePath === options.anchorFile) {
      sc.gitBoost = 1.0;
    }
  }

  // 7.6 Scoring & Ranking
  const scoredList = Array.from(candidates.values()).map(sc => {
    sc.score = calculateFinalScore(sc, options.weights);
    return sc;
  });

  scoredList.sort((a, b) => {
    if (a.alwaysInclude && !b.alwaysInclude) return -1;
    if (!a.alwaysInclude && b.alwaysInclude) return 1;
    return b.score - a.score;
  });

  // 7.7 Token Budget Assembly
  return assembleContext(scoredList, options.tokenBudget, db);
}
```

### src.retrieval.queryEngine.mapDbRowToChunk (lines 89-105)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/retrieval/scorer.ts

### src.retrieval.scorer.calculateFinalScore (lines 6-15)
```typescript
function calculateFinalScore(
  chunk: ScoredChunk,
  weights: ScoringWeights
): number {
  return (
    (chunk.vectorScore * weights.vector) +
    (chunk.graphProximity * weights.graph) +
    (chunk.gitBoost * weights.git)
  );
}
```

## File: src/types.ts

### src.types.ChunkType (lines 1-7)
```typescript
type ChunkType =
  | "function"
  | "class_container"
  | "method"
  | "interface"
  | "type_definition"
  | "import_block";
```

### src.types.ChunkLevel (lines 9-9)
```typescript
type ChunkLevel = "top_level" | "container" | "member";
```

### src.types.EdgeType (lines 11-11)
```typescript
type EdgeType = "calls" | "imports" | "extends" | "implements";
```

### src.types.Chunk (lines 13-27)
```typescript
interface Chunk {
  id: string;                  // stable hash of filePath + symbolFQN
  fqn: string;                 // fully qualified name: module.ClassName.methodName
  shortName: string;
  chunkType: ChunkType;
  chunkLevel: ChunkLevel;
  parentId: string | null;     // null for top-level, container chunk ID for methods
  filePath: string;            // relative to project root
  startLine: number;
  endLine: number;
  rawText: string;
  docstring: string | null;
  exported: boolean;
  language: string;
}
```

### src.types.Edge (lines 29-33)
```typescript
interface Edge {
  fromChunkId: string;
  toChunkId: string;
  edgeType: EdgeType;
}
```

### src.types.UnresolvedRef (lines 35-38)
```typescript
interface UnresolvedRef {
  fromChunkId: string;
  rawReference: string;
}
```

### src.types.ScoredChunk (lines 40-47)
```typescript
interface ScoredChunk {
  chunk: Chunk;
  score: number;
  vectorScore: number;
  graphProximity: number;
  gitBoost: number;
  alwaysInclude: boolean;      // true for parent containers of retrieved members
}
```

### src.types.SourceFile (lines 49-54)
```typescript
interface SourceFile {
  absolutePath: string;
  relativePath: string;
  language: string;
  hash: string;
}
```

### src.types.Manifest (lines 56-58)
```typescript
interface Manifest {
  files: Record<string, string>; // relativePath -> hash
}
```

### src.types.ScoringWeights (lines 60-64)
```typescript
interface ScoringWeights {
  vector: number;
  graph: number;
  git: number;
}
```

### src.types.QueryOptions (lines 66-71)
```typescript
interface QueryOptions {
  tokenBudget: number;
  topK: number;
  anchorFile?: string;
  weights: ScoringWeights;
}
```

## File: src/utils/configLoader.ts

### src.utils.configLoader.AppConfig (lines 4-18)
```typescript
interface AppConfig {
  ignore?: string[];
  budget?: number;
  queryBudget?: number;
  topK?: number;
  scoringWeights?: {
    vector: number;
    graph: number;
    git: number;
  };
  adaptiveDepthThreshold?: number;
  outputFile?: string;
  embeddingModel?: string;
  apiKey?: string;
}
```

### src.utils.configLoader.DEFAULT_CONFIG (lines 20-32)
```typescript
const DEFAULT_CONFIG: AppConfig = {
  budget: 80000,
  queryBudget: 16000,
  topK: 20,
  scoringWeights: {
    vector: 0.6,
    graph: 0.25,
    git: 0.15,
  },
  adaptiveDepthThreshold: 0.5,
  outputFile: "CODEBASE.md",
  embeddingModel: "models/gemini-embedding-001",
};
```

### src.utils.configLoader.loadConfig (lines 34-44)
```typescript
async function loadConfig(rootDir: string): Promise<AppConfig> {
  const configPath = path.join(rootDir, ".context-engine.json");
  let userConfig: AppConfig = {};
  try {
    const content = await fs.readFile(configPath, "utf-8");
    userConfig = JSON.parse(content);
  } catch {
    // No config file found
  }
  return { ...DEFAULT_CONFIG, ...userConfig };
}
```

### src.utils.configLoader.saveApiKey (lines 46-61)
```typescript
async function saveApiKey(rootDir: string, apiKey: string) {
  const configPath = path.join(rootDir, ".context-engine.json");
  const dir = path.dirname(configPath);
  if (!(await fs.access(dir).then(() => true).catch(() => false))) {
    await fs.mkdir(dir, { recursive: true });
  }

  let config: AppConfig = {};
  try {
    const content = await fs.readFile(configPath, "utf-8");
    config = JSON.parse(content);
  } catch {}

  config.apiKey = apiKey;
  await fs.writeFile(configPath, JSON.stringify(config, null, 2), "utf-8");
}
```

## File: src/utils/hasher.ts

### src.utils.hasher.computeHash (lines 7-10)
```typescript
async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
}
```

## File: src/utils/tokenCounter.ts

### src.utils.tokenCounter.encoding (lines 3-3)
```typescript
const encoding = get_encoding("cl100k_base");
```

### src.utils.tokenCounter.countTokens (lines 8-10)
```typescript
function countTokens(text: string): number {
  return encoding.encode(text).length;
}
```

## File: src/walker/fileWalker.ts

### src.walker.fileWalker.DEFAULT_IGNORE (lines 9-40)
```typescript
const DEFAULT_IGNORE = [
  "**/.git/**",
  "**/node_modules/**",
  "**/.next/**",
  "**/.vercel/**",
  "**/.turbo/**",
  "**/dist/**",
  "**/build/**",
  "**/out/**",
  "**/coverage/**",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lock",
  "**/*.lock",
  "**/*.bin",
  "**/*.exe",
  "**/*.dll",
  "**/*.so",
  "**/*.dylib",
  "**/*.pyc",
  "**/*.png",
  "**/*.jpg",
  "**/*.jpeg",
  "**/*.gif",
  "**/*.svg",
  "**/*.ico",
  "**/*.woff",
  "**/*.woff2",
  "**/*.ttf",
  "**/*.eot",
];
```

### src.walker.fileWalker.MANIFEST_PATH (lines 42-42)
```typescript
const MANIFEST_PATH = ".context-engine/manifest.json";
```

### src.walker.fileWalker.loadManifest (lines 47-55)
```typescript
async function loadManifest(rootDir: string): Promise<Manifest> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return JSON.parse(content) as Manifest;
  } catch (error) {
    return { files: {} };
  }
}
```

### src.walker.fileWalker.saveManifest (lines 60-65)
```typescript
async function saveManifest(rootDir: string, manifest: Manifest): Promise<void> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  const dir = path.dirname(fullPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(fullPath, JSON.stringify(manifest, null, 2), "utf-8");
}
```

### src.walker.fileWalker.walkProject (lines 70-121)
```typescript
async function walkProject(rootDir: string): Promise<SourceFile[]> {
  const ig = ignore().add(DEFAULT_IGNORE);
  
  // Load .contextignore if present
  try {
    const contextIgnorePath = path.join(rootDir, ".contextignore");
    const contextIgnoreContent = await fs.readFile(contextIgnorePath, "utf-8");
    ig.add(contextIgnoreContent);
  } catch (error) {
    // .contextignore not found, ignore
  }

  // Find all files
  const entries = await fg("**/*", {
    cwd: rootDir,
    absolute: true,
    dot: true,
  });

  const manifest = await loadManifest(rootDir);
  const sourceFiles: SourceFile[] = [];

  for (const absolutePath of entries) {
    const relativePath = path.relative(rootDir, absolutePath);
    
    // Skip ignored files
    if (ig.ignores(relativePath)) {
      continue;
    }

    // Detect language
    const language = detectLanguage(absolutePath);
    if (!language) {
      continue;
    }

    // Check hash
    const hash = await computeHash(absolutePath);
    const oldHash = manifest.files[relativePath];

    if (!oldHash || oldHash !== hash) {
      sourceFiles.push({
        absolutePath,
        relativePath,
        language,
        hash,
      });
    }
  }

  return sourceFiles;
}
```

## File: src/walker/languageDetector.ts

### src.walker.languageDetector.LANGUAGE_MAP (lines 4-17)
```typescript
const LANGUAGE_MAP: Record<string, string> = {
  ".ts": "typescript",
  ".tsx": "tsx",
  ".js": "javascript",
  ".jsx": "javascript",
  ".py": "python",
  ".rs": "rust",
  ".go": "go",
  ".java": "java",
  ".cpp": "cpp",
  ".c": "c",
  ".rb": "ruby",
  ".php": "php",
};
```

### src.walker.languageDetector.detectLanguage (lines 23-33)
```typescript
function detectLanguage(filePath: string): string | null {
  const ext = path.extname(filePath).toLowerCase();
  const lang = LANGUAGE_MAP[ext];

  if (!lang) {
    process.stderr.write(chalk.yellow(`Warning: Unknown file extension "${ext}" for ${filePath}. Skipping.\n`));
    return null;
  }

  return lang;
}
```


```

## File: Previous-arch.html

### Previous-arch (lines 1-659)
```html
import { Command } from "commander";
import chalk from "chalk";
import * as fs from "fs/promises";
import path from "path";
import Database from "better-sqlite3";

// ─── Grouping heuristics ──────────────────────────────────────────────────────
// Maps a file path to a logical module group label + color theme.
// Extend this function to add new groups or adjust heuristics for your project.

interface GroupDef {
  label: string;
  color: string;
  bg: string;
  border: string;
}

function getGroup(filePath: string): GroupDef {
  const p = filePath.toLowerCase();

  if (p.includes("vscode") || p.includes("extension"))
    return { label: "VSCode Extension", color: "#1d4ed8", bg: "rgba(29,78,216,0.06)", border: "rgba(29,78,216,0.28)" };
  if (p.includes("scratch/") || p.includes("scripts/") || p.includes("/test") || p.includes("/eval"))
    return { label: "Scratch / Scripts", color: "#9a3412", bg: "rgba(154,52,18,0.06)", border: "rgba(154,52,18,0.25)" };
  if (p.includes("/cli/"))
    return { label: "CLI", color: "#7c3aed", bg: "rgba(124,58,237,0.06)", border: "rgba(124,58,237,0.28)" };
  if (p.includes("/parser/") || p.includes("/chunker") || p.includes("/languages/"))
    return { label: "Parser", color: "#0369a1", bg: "rgba(3,105,161,0.06)", border: "rgba(3,105,161,0.28)" };
  if (p.includes("/graph/"))
    return { label: "Graph", color: "#0f766e", bg: "rgba(15,118,110,0.06)", border: "rgba(15,118,110,0.28)" };
  if (p.includes("/retrieval/"))
    return { label: "Retrieval", color: "#b45309", bg: "rgba(180,83,9,0.06)", border: "rgba(180,83,9,0.28)" };
  if (p.includes("/embedding") || p.includes("/hnsw") || p.includes("gemini") || p.includes("openai"))
    return { label: "Embeddings", color: "#be185d", bg: "rgba(190,24,93,0.06)", border: "rgba(190,24,93,0.28)" };
  if (p.includes("/walker/") || p.includes("/detector"))
    return { label: "Walker", color: "#15803d", bg: "rgba(21,128,61,0.06)", border: "rgba(21,128,61,0.28)" };
  if (p.includes("component") || p.includes("/ui/") || p.includes("/views/"))
    return { label: "UI / Components", color: "#6d28d9", bg: "rgba(109,40,217,0.06)", border: "rgba(109,40,217,0.28)" };
  if (p.includes("/api/") || p.includes("/routes/") || p.includes("/handlers/"))
    return { label: "API / Routes", color: "#0891b2", bg: "rgba(8,145,178,0.06)", border: "rgba(8,145,178,0.28)" };
  if (p.includes("/db/") || p.includes("/store/") || p.includes("/repository"))
    return { label: "Data / Storage", color: "#065f46", bg: "rgba(6,95,70,0.06)", border: "rgba(6,95,70,0.28)" };

  // Default: utils / shared
  return { label: "Utils / Shared", color: "#525252", bg: "rgba(82,82,82,0.06)", border: "rgba(82,82,82,0.22)" };
}

// ─── HTML template ────────────────────────────────────────────────────────────

function generateHtml(
  projectName: string,
  files: string[],
  edges: { from: string; to: string }[]
): string {
  // Build grouped structure
  const groupMap = new Map<string, { def: GroupDef; files: string[] }>();
  for (const f of files) {
    const def = getGroup(f);
    if (!groupMap.has(def.label)) groupMap.set(def.label, { def, files: [] });
    groupMap.get(def.label)!.files.push(f);
  }

  // Build adjacency map (directed: from → [to])
  const adjMap: Record<string, string[]> = {};
  const radjMap: Record<string, string[]> = {};
  for (const f of files) { adjMap[f] = []; radjMap[f] = []; }
  for (const e of edges) {
    if (!adjMap[e.from]) adjMap[e.from] = [];
    if (!radjMap[e.to]) radjMap[e.to] = [];
    adjMap[e.from].push(e.to);
    radjMap[e.to].push(e.from);
  }

  const groupsJson = JSON.stringify(
    Array.from(groupMap.entries()).map(([label, { def, files }]) => ({
      label,
      ...def,
      files,
    }))
  );

  const adjJson = JSON.stringify(adjMap);
  const radjJson = JSON.stringify(radjMap);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${projectName} — Architecture</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "SF Mono", "Fira Code", "Cascadia Code", ui-monospace, monospace;
      background: #0d0d0f;
      color: #e2e2e5;
      min-height: 100vh;
      padding: 28px 20px 40px;
    }

    /* ── Header ── */
    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
      border-bottom: 1px solid rgba(255,255,255,0.07);
      padding-bottom: 16px;
    }
    .header-left { display: flex; align-items: baseline; gap: 10px; }
    .title {
      font-size: 15px;
      font-weight: 600;
      color: #f0f0f2;
      letter-spacing: -0.01em;
    }
    .subtitle {
      font-size: 11px;
      color: #666;
      letter-spacing: 0.03em;
    }
    .stats { font-size: 11px; color: #555; }
    .stats span { color: #888; }

    /* ── Reset button ── */
    .reset-btn {
      font-family: inherit;
      font-size: 11px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 5px;
      padding: 5px 12px;
      color: #888;
      cursor: pointer;
      transition: all 0.15s;
      letter-spacing: 0.03em;
    }
    .reset-btn:hover { background: rgba(255,255,255,0.08); color: #ccc; }

    /* ── Legend ── */
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 10px;
      color: #555;
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .legend-dot {
      width: 8px; height: 8px;
      border-radius: 2px;
      border: 1px solid;
      flex-shrink: 0;
    }

    /* ── Canvas ── */
    .arch-canvas { position: relative; width: 100%; }

    /* ── Group cards ── */
    .group-card {
      position: absolute;
      border-radius: 8px;
      border: 1px solid;
      padding: 9px 10px 10px;
      transition: opacity 0.2s;
      backdrop-filter: blur(0px);
    }
    .group-card.all-dimmed { opacity: 0.12; }

    .group-title {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 7px;
      padding-bottom: 5px;
      border-bottom: 1px solid currentColor;
      opacity: 0.5;
    }

    /* ── File pills ── */
    .node-pill {
      font-size: 10px;
      padding: 3px 7px;
      border-radius: 3px;
      margin: 2px 2px;
      display: inline-block;
      cursor: pointer;
      transition: all 0.15s;
      border: 1px solid transparent;
      line-height: 1.5;
      white-space: nowrap;
      opacity: 0.75;
      letter-spacing: 0.01em;
    }
    .node-pill:hover { opacity: 1; transform: translateY(-1px); }
    .node-pill.selected {
      opacity: 1;
      border-color: #4f8ef7 !important;
      box-shadow: 0 0 0 2px rgba(79,142,247,0.2);
    }
    .node-pill.dimmed { opacity: 0.08; pointer-events: none; }
    .node-pill.connected { opacity: 1; }

    /* ── SVG edges — sits BEHIND all cards via z-index ── */
    svg.edge-layer {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      overflow: visible;
      z-index: 0;
    }

    /* Cards always float above the SVG layer */
    .group-card { z-index: 1; }

    /* ── Info panel ── */
    .info-panel {
      background: #141416;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 8px;
      padding: 14px 16px;
      margin-top: 14px;
      font-size: 11px;
      min-height: 72px;
    }
    .info-file {
      font-size: 12px;
      font-weight: 600;
      color: #f0f0f2;
      margin-bottom: 10px;
      word-break: break-all;
      letter-spacing: -0.01em;
    }
    .deps-row { display: flex; gap: 20px; flex-wrap: wrap; }
    .dep-col { flex: 1; min-width: 140px; }
    .dep-label {
      color: #444;
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      margin-bottom: 6px;
    }
    .dep-chip {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 3px;
      padding: 2px 7px;
      font-size: 10px;
      display: inline-block;
      margin: 2px;
      color: #777;
      cursor: pointer;
      transition: all 0.15s;
    }
    .dep-chip:hover { color: #4f8ef7; border-color: rgba(79,142,247,0.4); background: rgba(79,142,247,0.06); }
    .empty-hint { color: #333; font-style: italic; font-size: 10px; }
    .placeholder { color: #444; font-size: 11px; }

    /* ── Edge legend ── */
    .edge-legend {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      margin-top: 10px;
    }
    .edge-legend-item { display: flex; align-items: center; gap: 5px; font-size: 10px; color: #444; letter-spacing: 0.03em; }
    .edge-legend-line { width: 20px; height: 1.5px; border-radius: 1px; }
  </style>
</head>
<body>

<div class="header">
  <div class="header-left">
    <span class="title">${projectName}</span>
    <span class="subtitle">architecture</span>
  </div>
  <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
    <span class="stats"><span>${files.length}</span> files &nbsp;·&nbsp; <span>${edges.length}</span> edges</span>
    <button class="reset-btn" id="resetBtn">↺ reset</button>
  </div>
</div>

<div class="legend" id="legend"></div>

<div class="arch-canvas" id="canvas">
  <svg class="edge-layer" id="edgeSvg">
    <defs>
      <marker id="ah-import" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#4f8ef7" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="ah-usedby" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#34d399" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>
  </svg>
</div>

<div class="info-panel" id="infoPanel">
  <div class="placeholder">select a file to inspect its connections</div>
</div>

<div class="edge-legend">
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#4f8ef7"></div>imports (outgoing)
  </div>
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#34d399"></div>used by (incoming)
  </div>
</div>

<script>
const GROUPS = ${groupsJson};
const ADJ   = ${adjJson};
const RADJ  = ${radjJson};

function shortName(f) {
  return f.split('/').pop().replace(/\\.ts$/, '');
}

const canvas   = document.getElementById('canvas');
const edgeSvg  = document.getElementById('edgeSvg');
const infoPanel = document.getElementById('infoPanel');
const legendEl = document.getElementById('legend');

// Legend
GROUPS.forEach(g => {
  const item = document.createElement('div');
  item.className = 'legend-item';
  item.innerHTML = \`<div class="legend-dot" style="background:\${g.bg};border-color:\${g.border};"></div><span>\${g.label}</span>\`;
  legendEl.appendChild(item);
});

let selectedFile = null;
let edgeEls = [];

function layout() {
  const W = canvas.offsetWidth;
  const COL = W < 500 ? 1 : W < 800 ? 2 : 3;
  const GUTTER = 12;
  const colW = Math.floor((W - GUTTER * (COL + 1)) / COL);
  const colHeights = Array(COL).fill(GUTTER);

  canvas.querySelectorAll('.group-card').forEach(e => e.remove());
  // Keep SVG as first child so cards always render on top of edges
  if (edgeSvg.parentNode !== canvas) canvas.insertBefore(edgeSvg, canvas.firstChild);
  else canvas.insertBefore(edgeSvg, canvas.firstChild);

  GROUPS.forEach((g, gi) => {
    const col = gi % COL;
    const x = GUTTER + col * (colW + GUTTER);
    const y = colHeights[col];

    const card = document.createElement('div');
    card.className = 'group-card';
    card.dataset.gid = g.label;
    card.style.cssText = \`left:\${x}px;top:\${y}px;width:\${colW}px;background:\${g.bg};border-color:\${g.border};color:\${g.color};\`;

    const title = document.createElement('div');
    title.className = 'group-title';
    title.textContent = g.label;
    card.appendChild(title);

    const pillsDiv = document.createElement('div');
    (g.files || []).forEach(f => {
      const pill = document.createElement('span');
      pill.className = 'node-pill';
      pill.dataset.file = f;
      pill.textContent = shortName(f);
      pill.title = f;
      pill.style.cssText = \`background:\${g.bg};color:\${g.color};border-color:\${g.border};\`;
      pill.addEventListener('click', () => selectFile(f));
      pillsDiv.appendChild(pill);
    });
    card.appendChild(pillsDiv);
    canvas.appendChild(card);

    const rows = Math.ceil((g.files || []).length / Math.max(1, Math.floor(colW / 85)));
    colHeights[col] += 32 + rows * 26 + 16 + GUTTER;
  });

  const totalH = Math.max(...colHeights) + 20;
  canvas.style.height = totalH + 'px';
  edgeSvg.setAttribute('viewBox', \`0 0 \${W} \${totalH}\`);
}

// Returns the center of an element relative to the canvas
function getCenter(el) {
  const r  = el.getBoundingClientRect();
  const cr = canvas.getBoundingClientRect();
  return { x: r.left - cr.left + r.width / 2, y: r.top - cr.top + r.height / 2 };
}

// Returns the card element that contains a given file pill
function getCardForFile(f) {
  const pill = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(f)}"]\`);
  return pill ? pill.closest('.group-card') : null;
}

// Returns a point on the border of a card that faces toward a target point
function getCardEdgePoint(card, toward) {
  const r  = card.getBoundingClientRect();
  const cr = canvas.getBoundingClientRect();
  const cx = r.left - cr.left + r.width  / 2;
  const cy = r.top  - cr.top  + r.height / 2;
  const dx = toward.x - cx;
  const dy = toward.y - cy;
  // Clamp to card boundary
  const scaleX = r.width  / 2 / (Math.abs(dx) || 1);
  const scaleY = r.height / 2 / (Math.abs(dy) || 1);
  const scale  = Math.min(scaleX, scaleY);
  return { x: cx + dx * scale, y: cy + dy * scale };
}

// Cross-card edge: smooth cubic bezier between card borders
function drawEdge(from, to, color, markerId) {
  const dx = to.x - from.x;
  const mx = from.x + dx * 0.5;
  const d = \`M\${from.x},\${from.y} C\${mx},\${from.y} \${mx},\${to.y} \${to.x},\${to.y}\`;
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', color);
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('opacity', '0.55');
  path.setAttribute('marker-end', \`url(#\${markerId})\`);
  edgeSvg.appendChild(path);
  edgeEls.push(path);
}

// Intra-card edge: loops outside the bottom edge of the card so it never
// overlaps pill text. Each pair gets a slightly different bulge offset
// so multiple intra edges don't pile on top of each other.
function drawIntraEdge(fromPill, toPill, card, color, markerId, idx) {
  const cr  = canvas.getBoundingClientRect();
  const cdr = card.getBoundingClientRect();
  const fr  = fromPill.getBoundingClientRect();
  const tr  = toPill.getBoundingClientRect();

  // Exit/entry points: bottom-centre of each pill
  const fx = fr.left - cr.left + fr.width / 2;
  const fy = fr.bottom - cr.top;
  const tx = tr.left - cr.left + tr.width / 2;
  const ty = tr.bottom - cr.top;

  // Loop drops below the card bottom; stagger each edge by idx
  const cardBottom = cdr.bottom - cr.top;
  const bulge = cardBottom + 14 + idx * 10;

  const d = \`M\${fx},\${fy} C\${fx},\${bulge} \${tx},\${bulge} \${tx},\${ty}\`;
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', color);
  path.setAttribute('stroke-width', '1.2');
  path.setAttribute('opacity', '0.5');
  path.setAttribute('stroke-dasharray', '4 3');
  path.setAttribute('marker-end', \`url(#\${markerId})\`);
  edgeSvg.appendChild(path);
  edgeEls.push(path);
}

function selectFile(f) {
  if (selectedFile === f) { resetAll(); return; }
  selectedFile = f;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];

  const imports = ADJ[f]  || [];
  const usedBy  = RADJ[f] || [];
  const connected = new Set([f, ...imports, ...usedBy]);

  canvas.querySelectorAll('.node-pill').forEach(p => {
    p.classList.remove('selected', 'dimmed', 'connected');
    const pf = p.dataset.file;
    if (pf === f)               p.classList.add('selected');
    else if (connected.has(pf)) p.classList.add('connected');
    else                        p.classList.add('dimmed');
  });

  canvas.querySelectorAll('.group-card').forEach(card => {
    const g = GROUPS.find(x => x.label === card.dataset.gid);
    const hasConn = g && (g.files || []).some(gf => connected.has(gf));
    card.classList.toggle('all-dimmed', !hasConn);
  });

  requestAnimationFrame(() => {
    const srcCard = getCardForFile(f);
    if (!srcCard) return;
    let intraIdx = 0;

    // Draw imports (f → target)
    imports.forEach(target => {
      const tCard = getCardForFile(target);
      if (!tCard) return;

      if (tCard === srcCard) {
        // Same card — loop outside the card bottom
        const fromPill = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(f)}"]\`);
        const toPill   = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(target)}"]\`);
        if (fromPill && toPill) drawIntraEdge(fromPill, toPill, srcCard, '#4f8ef7', 'ah-import', intraIdx++);
      } else {
        const tCenter = getCenter(tCard);
        const sCenter = getCenter(srcCard);
        const fromPt  = getCardEdgePoint(srcCard, tCenter);
        const toPt    = getCardEdgePoint(tCard,   sCenter);
        drawEdge(fromPt, toPt, '#4f8ef7', 'ah-import');
      }
    });

    // Draw used-by (src → f)
    usedBy.forEach(src => {
      const sCard = getCardForFile(src);
      if (!sCard) return;

      if (sCard === srcCard) {
        const fromPill = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(src)}"]\`);
        const toPill   = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(f)}"]\`);
        if (fromPill && toPill) drawIntraEdge(fromPill, toPill, srcCard, '#34d399', 'ah-usedby', intraIdx++);
      } else {
        const sCenter2 = getCenter(sCard);
        const fCenter  = getCenter(srcCard);
        const fromPt2  = getCardEdgePoint(sCard,   fCenter);
        const toPt2    = getCardEdgePoint(srcCard, sCenter2);
        drawEdge(fromPt2, toPt2, '#34d399', 'ah-usedby');
      }
    });
  });

  infoPanel.innerHTML = \`
    <div class="info-file">\${f}</div>
    <div class="deps-row">
      <div class="dep-col">
        <div class="dep-label">imports (\${imports.length})</div>
        \${imports.length
          ? imports.map(t => \`<span class="dep-chip" title="\${t}" onclick="selectFile('\${t.replace(/'/g, "\\\\'")}')">→ \${shortName(t)}</span>\`).join('')
          : '<span class="empty-hint">no outgoing imports</span>'}
      </div>
      <div class="dep-col">
        <div class="dep-label">used by (\${usedBy.length})</div>
        \${usedBy.length
          ? usedBy.map(t => \`<span class="dep-chip" title="\${t}" onclick="selectFile('\${t.replace(/'/g, "\\\\'")}')">← \${shortName(t)}</span>\`).join('')
          : '<span class="empty-hint">not imported anywhere</span>'}
      </div>
    </div>\`;
}

function resetAll() {
  selectedFile = null;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];
  canvas.querySelectorAll('.node-pill').forEach(p => p.classList.remove('selected', 'dimmed', 'connected'));
  canvas.querySelectorAll('.group-card').forEach(c => c.classList.remove('all-dimmed'));
  infoPanel.innerHTML = '<div class="placeholder">select a file to inspect its connections</div>';
}

window.selectFile = selectFile;
document.getElementById('resetBtn').addEventListener('click', resetAll);

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { resetAll(); layout(); }, 150);
});

layout();
</script>
</body>
</html>`;
}

// ─── Command registration ─────────────────────────────────────────────────────

function registerVizCommand(program: Command) {
  program
    .command("viz [rootDir]")
    .description("Generate a high-level architectural diagram")
    .option("--output <path>", "Output file path (default: ARCHITECTURE.md or .html)")
    .option("--html", "Generate a standalone HTML visualization")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const isHtml = options.html;
      const defaultExt = isHtml ? "html" : "md";
      const outputPath = path.join(rootDir, options.output || `ARCHITECTURE.${defaultExt}`);

      if (!(await fs.access(dbPath).then(() => true).catch(() => false))) {
        console.error(chalk.red("Error: Graph database not found. Run 'index' first."));
        process.exit(1);
      }

      const db = new Database(dbPath);
      console.error(chalk.cyan("Generating architectural visualization..."));

      // ── Pull data from DB ──
      const fileRows = db
        .prepare("SELECT DISTINCT file_path FROM chunks ORDER BY file_path")
        .all() as { file_path: string }[];

      const edgeRows = db
        .prepare(`
          SELECT DISTINCT
            c1.file_path AS from_file,
            c2.file_path AS to_file
          FROM edges e
          JOIN chunks c1 ON e.from_chunk_id = c1.id
          JOIN chunks c2 ON e.to_chunk_id   = c2.id
          WHERE c1.file_path != c2.file_path
        `)
        .all() as { from_file: string; to_file: string }[];

      const files = fileRows.map((r) => r.file_path);
      const edges = edgeRows.map((r) => ({ from: r.from_file, to: r.to_file }));

      // ── Generate output ──
      let finalOutput: string;

      if (isHtml) {
        const projectName = path.basename(rootDir);
        finalOutput = generateHtml(projectName, files, edges);
      } else {
        // Markdown fallback: simple mermaid graph (unchanged behaviour)
        let mermaidText = "graph LR\n";
        mermaidText += '    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px,color:#333,font-size:12px;\n';
        mermaidText += '    classDef source fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#01579b,font-weight:bold;\n\n';

        const fileIdMap = new Map<string, string>();
        files.forEach((f, i) => {
          const id = `file_${i}`;
          fileIdMap.set(f, id);
          mermaidText += `    ${id}["${f}"]:::source\n`;
        });
        edges.forEach((e) => {
          const fromId = fileIdMap.get(e.from);
          const toId   = fileIdMap.get(e.to);
          if (fromId && toId) mermaidText += `    ${fromId} --> ${toId}\n`;
        });

        finalOutput = `# Project Architecture\n\n\`\`\`mermaid\n${mermaidText}\`\`\``;
      }

      await fs.writeFile(outputPath, finalOutput, "utf-8");
      console.error(chalk.green(`✓ Visualization written to ${outputPath}`));
    });
}

export { registerVizCommand };
```

## File: README.md

### README (lines 1-16)
```markdown
# cli

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.5. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

```

## File: aut1h-context.md

### aut1h-context (lines 1-1)
```markdown

```

## File: auth-context.md

### auth-context (lines 1-1319)
```markdown
## File: src/embeddings/hnswIndex.ts

### src.embeddings.hnswIndex.DIMENSION (lines 6-6)
```typescript
const DIMENSION = 3072;
```

### src.embeddings.hnswIndex.VectorMeta (lines 8-12)
```typescript
interface VectorMeta {
  labels: Record<number, string>; // label -> chunkId
  chunkIdToLabel: Record<string, number>; // chunkId -> label
  nextLabel: number;
}
```

### src.embeddings.hnswIndex.VectorStore (lines 14-106)
```typescript
Class: VectorStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.embeddings.hnswIndex.VectorStore.meta (lines 16-16)
```typescript
private meta: VectorMeta
```

### src.embeddings.hnswIndex.VectorStore.exists (lines 50-57)
```typescript
private async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
```

## File: scratch/testClass.ts

### scratch.testClass.TestClass (lines 4-16)
```typescript
Class: TestClass
Inheritance: 
Docstring: /**
 * This is a test class
 */
Methods:

```

### scratch.testClass.TestClass.constructor (lines 5-7)
```typescript
constructor(public name: string) {
    super();
  }
```

### scratch.testClass.TestClass.testMethod (lines 12-15)
```typescript
public testMethod(arg: string): number {
    console.log(this.name, arg);
    return 42;
  }
```

## File: context-engine-vscode/src/providers/statusBar.ts

### context-engine-vscode.src.providers.statusBar.StatusBarProvider (lines 4-44)
```typescript
Class: StatusBarProvider
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider._statusBarItem (lines 5-5)
```typescript
private _statusBarItem: vscode.StatusBarItem
```

## File: src/walker/fileWalker.ts

### src.walker.fileWalker.loadManifest (lines 47-55)
```typescript
async function loadManifest(rootDir: string): Promise<Manifest> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return JSON.parse(content) as Manifest;
  } catch (error) {
    return { files: {} };
  }
}
```

### src.walker.fileWalker.saveManifest (lines 60-65)
```typescript
async function saveManifest(rootDir: string, manifest: Manifest): Promise<void> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  const dir = path.dirname(fullPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(fullPath, JSON.stringify(manifest, null, 2), "utf-8");
}
```

### src.walker.fileWalker.walkProject (lines 70-121)
```typescript
async function walkProject(rootDir: string): Promise<SourceFile[]> {
  const ig = ignore().add(DEFAULT_IGNORE);
  
  // Load .contextignore if present
  try {
    const contextIgnorePath = path.join(rootDir, ".contextignore");
    const contextIgnoreContent = await fs.readFile(contextIgnorePath, "utf-8");
    ig.add(contextIgnoreContent);
  } catch (error) {
    // .contextignore not found, ignore
  }

  // Find all files
  const entries = await fg("**/*", {
    cwd: rootDir,
    absolute: true,
    dot: true,
  });

  const manifest = await loadManifest(rootDir);
  const sourceFiles: SourceFile[] = [];

  for (const absolutePath of entries) {
    const relativePath = path.relative(rootDir, absolutePath);
    
    // Skip ignored files
    if (ig.ignores(relativePath)) {
      continue;
    }

    // Detect language
    const language = detectLanguage(absolutePath);
    if (!language) {
      continue;
    }

    // Check hash
    const hash = await computeHash(absolutePath);
    const oldHash = manifest.files[relativePath];

    if (!oldHash || oldHash !== hash) {
      sourceFiles.push({
        absolutePath,
        relativePath,
        language,
        hash,
      });
    }
  }

  return sourceFiles;
}
```

## File: src/embeddings/geminiClient.ts

### src.embeddings.geminiClient.EmbeddedChunk (lines 91-94)
```typescript
interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}
```

## File: src/retrieval/queryEngine.ts

### src.retrieval.queryEngine.retrieveContext (lines 12-87)
```typescript
async function retrieveContext(
  query: string,
  options: QueryOptions,
  db: Database,
  rootDir: string = "."
): Promise<string> {
  // 1. Vector Search
  const queryVector = await embedQuery(query);
  const vectorStore = new VectorStore(10000, rootDir);
  await vectorStore.init();
  const searchResults = vectorStore.search(queryVector, options.topK);

  const candidates = new Map<string, ScoredChunk>();

  // Fetch metadata from SQLite
  for (const res of searchResults) {
    if (!res.chunkId) continue;
    const chunkRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(res.chunkId) as any;
    if (chunkRow) {
      const chunk = mapDbRowToChunk(chunkRow);
      candidates.set(chunk.id, {
        chunk,
        score: 0,
        vectorScore: 1 - res.score, // HNSW distances to similarity
        graphProximity: 0,
        gitBoost: 0,
        alwaysInclude: false,
      });

      // 7.3 Parent Context Injection
      if (chunk.parentId) {
        const parentRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(chunk.parentId) as any;
        if (parentRow) {
          const parent = mapDbRowToChunk(parentRow);
          candidates.set(parent.id, {
            chunk: parent,
            score: 0,
            vectorScore: 0,
            graphProximity: 0,
            gitBoost: 0,
            alwaysInclude: true,
          });
        }
      }
    }
  }

  // 7.4 Adaptive Graph Expansion
  expandGraph(candidates, options.tokenBudget, db);

  // 7.5 Git Priority Boost
  const recentFiles = new Set(getRecentChanges());
  for (const sc of Array.from(candidates.values())) {
    if (recentFiles.has(sc.chunk.filePath)) {
      sc.gitBoost = 0.5;
    }
    if (options.anchorFile && sc.chunk.filePath === options.anchorFile) {
      sc.gitBoost = 1.0;
    }
  }

  // 7.6 Scoring & Ranking
  const scoredList = Array.from(candidates.values()).map(sc => {
    sc.score = calculateFinalScore(sc, options.weights);
    return sc;
  });

  scoredList.sort((a, b) => {
    if (a.alwaysInclude && !b.alwaysInclude) return -1;
    if (!a.alwaysInclude && b.alwaysInclude) return 1;
    return b.score - a.score;
  });

  // 7.7 Token Budget Assembly
  return assembleContext(scoredList, options.tokenBudget, db);
}
```

## File: src/cli/commands/index.ts

### src.cli.commands.index.registerIndexCommand (lines 13-99)
```typescript
function registerIndexCommand(program: Command) {
  program
    .command("index [rootDirs...]")
    .description("Index one or more codebases into a unified store")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirs, options) => {
      const roots = rootDirs.length > 0 ? rootDirs.map(r => path.resolve(r)) : [process.cwd()];
      const start = Date.now();
      
      // Use the first root as the primary project root for storing metadata
      const primaryRoot = roots[0];
      const config = await loadConfig(primaryRoot);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(primaryRoot, apiKey);
        }
      }

      console.error(chalk.cyan(`Indexing ${roots.length} root(s)...`));
      
      const allFiles = [];
      for (const root of roots) {
        const files = await walkProject(root);
        allFiles.push(...files);
      }
      
      console.error(chalk.green(`✓ Found ${allFiles.length} changed files across all roots.`));

      const symbolTable = new SymbolTable();
      const dbPath = path.join(primaryRoot, ".context-engine/graph.db");
      const graphStore = new GraphStore(dbPath);
      const allChunks = [];
      const allRefs = [];

      // 2. Parse & Chunk
      for (const file of allFiles) {
        const { chunks, refs } = await chunkFile(file);
        allChunks.push(...chunks);
        allRefs.push(...refs);
        for (const chunk of chunks) {
          symbolTable.addChunk(chunk);
        }
      }

      // 3. Resolve Graph
      const resolver = new EdgeResolver(symbolTable);
      const edges = resolver.resolveEdges(allRefs, allChunks);
      
      graphStore.insertChunks(allChunks);
      graphStore.insertEdges(edges);
      graphStore.insertUnresolvedRefs(allRefs);

      // 4. Embeddings
      let embeddingCount = 0;
      if (options.withEmbeddings) {
        console.error(chalk.cyan("Generating embeddings..."));
        const embeddings = await embedChunks(allChunks);
        embeddingCount = embeddings.length;
        const vectorStore = new VectorStore(1000000, primaryRoot);
        await vectorStore.init();
        await vectorStore.addChunks(embeddings);
        await vectorStore.save();
      }

      // 5. Manifest update (Simplified for multi-root: manifest in primaryRoot only)
      const manifest = { files: {} as Record<string, string> };
      for (const file of allFiles) {
        manifest.files[file.relativePath] = file.hash;
      }
      await saveManifest(primaryRoot, manifest);

      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.error(chalk.bold.green("\nIndex Summary:"));
      console.error(`- Roots indexed: ${roots.length}`);
      console.error(`- Files scanned: ${allFiles.length}`);
      console.error(`- Chunks extracted: ${allChunks.length}`);
      console.error(`- Graph edges built: ${edges.length}`);
      if (options.withEmbeddings) console.error(`- Embeddings generated: ${embeddingCount}`);
      console.error(`- Time taken: ${duration}s`);
    });
}
```

## File: src/graph/edgeResolver.ts

### src.graph.edgeResolver.EdgeResolver (lines 4-70)
```typescript
Class: EdgeResolver
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.edgeResolver.EdgeResolver.constructor (lines 5-5)
```typescript
constructor(private symbolTable: SymbolTable) {}
```

### src.graph.edgeResolver.EdgeResolver.resolveEdges (lines 10-43)
```typescript
public resolveEdges(unresolvedRefs: UnresolvedRef[], allChunks: Chunk[]): Edge[] {
    const edges: Edge[] = [];
    
    // Group chunks by file for faster per-file lookup
    const chunksByFile = new Map<string, Chunk[]>();
    for (const chunk of allChunks) {
      if (!chunksByFile.has(chunk.filePath)) chunksByFile.set(chunk.filePath, []);
      chunksByFile.get(chunk.filePath)!.push(chunk);
    }

    // Prepare a mapping of short names to list of chunk IDs globally
    const globalShortNameMap = new Map<string, string[]>();
    for (const [fqn, meta] of this.symbolTable.globalTable) {
      const shortName = fqn.split(".").pop()!;
      if (!globalShortNameMap.has(shortName)) globalShortNameMap.set(shortName, []);
      globalShortNameMap.get(shortName)!.push(meta.chunkId);
    }

    for (const ref of unresolvedRefs) {
      const fromChunk = allChunks.find(c => c.id === ref.fromChunkId);
      if (!fromChunk) continue;

      const targetId = this.resolveRef(ref, fromChunk, globalShortNameMap);
      if (targetId) {
        edges.push({
          fromChunkId: ref.fromChunkId,
          toChunkId: targetId,
          edgeType: "calls", // Default for now
        });
      }
    }

    return edges;
  }
```

## File: src/utils/tokenCounter.ts

### src.utils.tokenCounter.encoding (lines 3-3)
```typescript
const encoding = get_encoding("cl100k_base");
```

### src.utils.tokenCounter.countTokens (lines 8-10)
```typescript
function countTokens(text: string): number {
  return encoding.encode(text).length;
}
```

## File: src/generator/fileGenerator.ts

### src.generator.fileGenerator.generateFullContext (lines 9-52)
```typescript
async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  // For token counting we still need the content in memory for now, 
  // but we write it out efficiently.
  let contentBuffer = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  const stream = fs.createWriteStream(outputPath);
  stream.write("# Project Context\n\n");

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    let fileHeader = `## File: ${filePath}\n\n`;
    stream.write(fileHeader);
    contentBuffer += fileHeader;

    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      let chunkContent = `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      chunkContent += "```" + c.language + "\n";
      chunkContent += c.raw_text + "\n";
      chunkContent += "```\n\n";
      
      stream.write(chunkContent);
      contentBuffer += chunkContent;
    }
  }

  stream.end();

  const tokens = countTokens(contentBuffer);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  return { tokens, mode: mode === "auto" ? "full" : mode };
}
```

## File: src/retrieval/assembler.ts

### src.retrieval.assembler.expandGraph (lines 9-43)
```typescript
function expandGraph(
  candidates: Map<string, ScoredChunk>,
  budget: number,
  db: Database
): Map<string, ScoredChunk> {
  const edgeTypes = ["calls", "extends", "implements"] as any;
  
  for (let depth = 1; depth <= 3; depth++) {
    const currentTokens = Array.from(candidates.values()).reduce((sum, c) => sum + countTokens(c.chunk.rawText), 0);
    if (currentTokens > budget * 0.5) break;

    const proximity = depth === 1 ? 1.0 : (depth === 2 ? 0.6 : 0.3);
    const newNeighbors: Chunk[] = [];

    for (const scored of Array.from(candidates.values())) {
      newNeighbors.push(...getDependencies(scored.chunk.id, 1, edgeTypes, db));
      newNeighbors.push(...getDependents(scored.chunk.id, 1, edgeTypes, db));
    }

    for (const chunk of newNeighbors) {
      if (!candidates.has(chunk.id)) {
        candidates.set(chunk.id, {
          chunk,
          score: 0,
          vectorScore: 0,
          graphProximity: proximity,
          gitBoost: 0,
          alwaysInclude: false,
        });
      }
    }
  }

  return candidates;
}
```

### src.retrieval.assembler.assembleContext (lines 48-107)
```typescript
function assembleContext(
  sortedChunks: ScoredChunk[],
  budget: number,
  db: Database
): string {
  let currentTokens = 0;
  const included = new Map<string, Chunk>();

  // 1. Always include parents/containers first
  for (const sc of sortedChunks) {
    if (sc.alwaysInclude) {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 2. Include other chunks greedily
  for (const sc of sortedChunks) {
    if (included.has(sc.chunk.id)) continue;

    if (sc.chunk.chunkType === "class_container") {
      // If it's a container, we include it and its top 2 methods if they were found
      // For simplicity, we just include the container for now as requested
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    } else {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 3. Format as Markdown
  const filesMap = new Map<string, Chunk[]>();
  for (const chunk of Array.from(included.values())) {
    if (!filesMap.has(chunk.filePath)) filesMap.set(chunk.filePath, []);
    filesMap.get(chunk.filePath)!.push(chunk);
  }

  let output = "";
  for (const [filePath, chunks] of Array.from(filesMap.entries())) {
    output += `## File: ${filePath}\n\n`;
    for (const chunk of chunks.sort((a, b) => a.startLine - b.startLine)) {
      output += `### ${chunk.fqn} (lines ${chunk.startLine}-${chunk.endLine})\n`;
      output += "```" + chunk.language + "\n";
      output += chunk.rawText + "\n";
      output += "```\n\n";
    }
  }

  return output;
}
```

## File: src/cli/commands/generate.ts

### src.cli.commands.generate.registerGenerateCommand (lines 9-45)
```typescript
function registerGenerateCommand(program: Command) {
  program
    .command("generate [rootDir]")
    .description("Generate CODEBASE.md context file")
    .option("--output <path>", "Output file path")
    .option("--compact", "Force compact mode (containers only)")
    .option("--full", "Force full mode regardless of token count")
    .option("--budget <tokens>", "Token threshold for auto-compact", "80000")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const config = await loadConfig(rootDir);
      
      const outputPath = options.output || config.outputFile || "CODEBASE.md";
      const budget = parseInt(options.budget || config.budget);
      const mode = options.compact ? "compact" : (options.full ? "full" : "auto");

      console.error(chalk.cyan(`Generating context to ${outputPath}...`));
      
      const result = await generateFullContext(
        path.join(rootDir, ".context-engine/graph.db"),
        path.join(rootDir, outputPath),
        budget,
        mode
      );

      console.error(chalk.green(`✓ Context generated successfully.`));
      console.error(`- Tokens: ${result.tokens}`);
      console.error(`- Mode: ${result.mode}`);

      // 9.5 Token Efficiency
      const db = new Database(path.join(rootDir, ".context-engine/graph.db"));
      const allChunks = db.prepare("SELECT raw_text FROM chunks").all() as { raw_text: string }[];
      const totalSourceTokens = allChunks.reduce((sum, c) => sum + countTokens(c.raw_text), 0);
      const efficiency = ((result.tokens / totalSourceTokens) * 100).toFixed(1);
      console.error(`- Efficiency: ${efficiency}% of total indexed code`);
    });
}
```

## File: src/cli/commands/query.ts

### src.cli.commands.query.registerQueryCommand (lines 8-65)
```typescript
function registerQueryCommand(program: Command) {
  program
    .command("query <query>")
    .description("Retrieve relevant context for a query")
    .option("--file <path>", "Anchor retrieval to a specific file")
    .option("--budget <tokens>", "Token budget for assembled context", "16000")
    .option("--top-k <n>", "Number of vector search candidates", "20")
    .option("--format <fmt>", "Output format: text or json", "text")
    .action(async (query, options) => {
      const rootDir = process.cwd();
      const config = await loadConfig(rootDir);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(rootDir, apiKey);
        }
      }

      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const db = new Database(dbPath);

      const queryOptions = {
        tokenBudget: parseInt(options.budget || config.queryBudget),
        topK: parseInt(options.topK || config.topK),
        anchorFile: options.file,
        weights: config.scoringWeights!,
      };

      try {
        const context = await retrieveContext(query, queryOptions, db, rootDir);
        if (options.format === "json") {
          console.log(JSON.stringify({ query, context }));
        } else {
          console.log(context);
          
          // 9.5 Token Efficiency
          const { countTokens } = await import("../../utils/tokenCounter.js");
          const retrievalTokens = countTokens(context);
          const outputPath = path.join(rootDir, config.outputFile || "CODEBASE.md");
          try {
            const staticContent = await fs.readFile(outputPath, "utf-8");
            const staticTokens = countTokens(staticContent);
            const efficiency = ((retrievalTokens / staticTokens) * 100).toFixed(1);
            process.stderr.write(`- Retrieval Efficiency: ${efficiency}% of static context (${retrievalTokens} / ${staticTokens} tokens)\n`);
          } catch {
            process.stderr.write(`- Retrieval Tokens: ${retrievalTokens}\n`);
          }
        }
      } catch (error) {
        process.stderr.write(`Query failed: ${error}\n`);
        process.exit(1);
      }
    });
}
```

## File: src/parser/chunker.ts

### src.parser.chunker.generateId (lines 39-41)
```typescript
function generateId(filePath: string, fqn: string): string {
  return createHash("md5").update(`${filePath}:${fqn}`).digest("hex");
}
```

### src.parser.chunker.chunkFile (lines 43-126)
```typescript
async function chunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  const parser = getParser(file.language);
  if (!parser) return { chunks: [], refs: [] };

  const chunks: Chunk[] = [];
  const refs: UnresolvedRef[] = [];

  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const tree = parser.parse(content);
    const root = tree.rootNode;

    const langDef = file.language === "python" ? PythonDefinition : TypeScriptDefinition;
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);

    function processNode(node: Parser.SyntaxNode, parentId: string | null, parentFQN: string) {
      const type = node.type;
      let currentChunk: Chunk | null = null;

      const isContainer = langDef.containerTypes.includes(type);
      const isMember = langDef.memberTypes.includes(type) && parentId !== null;
      const isTopLevel = langDef.topLevelTypes.includes(type) && parentId === null;

      if (isContainer || isMember || isTopLevel) {
        const fqn = langDef.getFQN(node, parentFQN);
        const id = generateId(file.relativePath, fqn);
        const shortName = node.childForFieldName("name")?.text || "anonymous";
        const docstring = langDef.getDocstring(node);
        
        let chunkType: ChunkType = "function";
        if (isContainer) chunkType = "class_container";
        else if (isMember) chunkType = "method";
        else if (type.includes("interface")) chunkType = "interface";
        else if (type.includes("type")) chunkType = "type_definition";
        else if (type.includes("import")) chunkType = "import_block";

        const chunkLevel: ChunkLevel = isMember ? "member" : (isContainer ? "container" : "top_level");

        let rawText = node.text;
        if (isContainer) {
          const extendsClause = node.namedChildren.find(c => c.type === "extends_clause")?.text || "";
          const implementsClause = node.namedChildren.find(c => c.type === "implements_clause")?.text || "";
          const inheritance = [extendsClause, implementsClause].filter(Boolean).join(" ");
          
          const methodsSummary: string[] = [];
          for (const child of node.namedChildren) {
            if (langDef.memberTypes.includes(child.type)) {
              const methodName = child.childForFieldName("name")?.text || "anonymous";
              const methodDoc = langDef.getDocstring(child);
              methodsSummary.push(`- ${methodName}${methodDoc ? `: ${methodDoc}` : ""}`);
            }
          }
          rawText = `Class: ${shortName}\nInheritance: ${inheritance}\nDocstring: ${docstring || "N/A"}\nMethods:\n${methodsSummary.join("\n")}`;
        }

        currentChunk = {
          id, fqn, shortName, chunkType, chunkLevel, parentId,
          filePath: file.relativePath,
          startLine: node.startPosition.row + 1,
          endLine: node.endPosition.row + 1,
          rawText, docstring,
          exported: true, language: file.language,
        };

        chunks.push(currentChunk);

        const nodeRefs = langDef.getReferences(node);
        nodeRefs.forEach(ref => {
          refs.push({ fromChunkId: id, rawReference: ref });
        });
      }

      for (const child of node.namedChildren) {
        processNode(child, currentChunk ? currentChunk.id : parentId, currentChunk ? currentChunk.fqn : parentFQN);
      }
    }

    processNode(root, null, fileFQNPrefix);
  } catch (error) {
    console.error(`Warning: Failed to parse ${file.relativePath}. Skipping. Error: ${error}`);
  }

  return { chunks, refs };
}
```

## File: context-engine-vscode/src/engine/runner.ts

### context-engine-vscode.src.engine.runner.execAsync (lines 7-7)
```typescript
const execAsync = promisify(exec);
```

### context-engine-vscode.src.engine.runner.runEngine (lines 18-56)
```typescript
async function runEngine(
  args: string[],
  cwd: string,
  onStderr?: (line: string) => void
): Promise<RunResult> {
  const cliPath = await getCliPath(cwd);
  
  return new Promise((resolve, reject) => {
    // On Windows, we might need shell: true depending on how it's installed
    const process = spawn(cliPath, args, { cwd, shell: true });
    
    let stdout = "";
    let stderr = "";

    process.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    process.stderr.on("data", (data) => {
      const line = data.toString();
      stderr += line;
      if (onStderr) {
        onStderr(line);
      }
    });

    process.on("close", (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        reject(new Error(`Context Engine CLI failed with code ${code}\n${stderr}`));
      }
    });

    process.on("error", (err) => {
      reject(new Error(`Failed to start Context Engine CLI: ${err.message}`));
    });
  });
}
```

### context-engine-vscode.src.engine.runner.getCliPath (lines 62-78)
```typescript
async function getCliPath(workspaceRoot: string): Promise<string> {
  // 1. Check settings
  const config = vscode.workspace.getConfiguration("context-engine");
  const settingsPath = config.get<string>("cliPath");
  if (settingsPath && settingsPath !== "context-engine") {
    return settingsPath;
  }

  // 2. Check local node_modules
  const localBin = path.join(workspaceRoot, "node_modules", ".bin", "context-engine");
  if (await fileExists(localBin)) {
    return localBin;
  }

  // 3. Fallback to system PATH (default)
  return "context-engine";
}
```

### context-engine-vscode.src.engine.runner.fileExists (lines 80-87)
```typescript
async function fileExists(filePath: string): Promise<boolean> {
  try {
    await vscode.workspace.fs.stat(vscode.Uri.file(filePath));
    return true;
  } catch {
    return false;
  }
}
```

## File: src/utils/configLoader.ts

### src.utils.configLoader.AppConfig (lines 4-18)
```typescript
interface AppConfig {
  ignore?: string[];
  budget?: number;
  queryBudget?: number;
  topK?: number;
  scoringWeights?: {
    vector: number;
    graph: number;
    git: number;
  };
  adaptiveDepthThreshold?: number;
  outputFile?: string;
  embeddingModel?: string;
  apiKey?: string;
}
```

### src.utils.configLoader.DEFAULT_CONFIG (lines 20-32)
```typescript
const DEFAULT_CONFIG: AppConfig = {
  budget: 80000,
  queryBudget: 16000,
  topK: 20,
  scoringWeights: {
    vector: 0.6,
    graph: 0.25,
    git: 0.15,
  },
  adaptiveDepthThreshold: 0.5,
  outputFile: "CODEBASE.md",
  embeddingModel: "models/gemini-embedding-001",
};
```

### src.utils.configLoader.loadConfig (lines 34-44)
```typescript
async function loadConfig(rootDir: string): Promise<AppConfig> {
  const configPath = path.join(rootDir, ".context-engine.json");
  let userConfig: AppConfig = {};
  try {
    const content = await fs.readFile(configPath, "utf-8");
    userConfig = JSON.parse(content);
  } catch {
    // No config file found
  }
  return { ...DEFAULT_CONFIG, ...userConfig };
}
```

## File: scripts/eval.ts

### scripts.eval.GoldenQuery (lines 6-9)
```typescript
interface GoldenQuery {
  query: string;
  expectedChunkIds: string[];
}
```

### scripts.eval.GOLDEN_SET (lines 11-21)
```typescript
const GOLDEN_SET: GoldenQuery[] = [
  {
    query: "How do I calculate file hashes?",
    expectedChunkIds: ["src.utils.hasher.computeHash"], // Simplified: using FQNs as a proxy for IDs for readability
  },
  {
    query: "How does the file walker handle ignoring files?",
    expectedChunkIds: ["src.walker.fileWalker.walkProject", "src.walker.fileWalker.DEFAULT_IGNORE"],
  },
  // ... Imagine 25-30 more here
];
```

### scripts.eval.runEval (lines 23-70)
```typescript
async function runEval() {
  const rootDir = process.cwd();
  const config = await loadConfig(rootDir);
  const db = new Database(".context-engine/graph.db");

  console.log(chalk.bold.blue("\n=== Starting Retrieval Evaluation ===\n"));

  let totalRecall = 0;

  for (const item of GOLDEN_SET) {
    console.log(`Query: "${item.query}"`);
    
    // We need to resolve FQNs to IDs for the eval
    const expectedIds = item.expectedChunkIds.map(fqn => {
      const row = db.prepare("SELECT id FROM chunks WHERE fqn = ?").get(fqn) as any;
      return row ? row.id : fqn;
    });

    const context = await retrieveContext(item.query, {
      tokenBudget: 16000,
      topK: 20,
      weights: config.scoringWeights!,
    }, db);

    // Check if expected IDs/FQNs appear in the context
    // This is a bit coarse (string matching) but works for a quick eval
    let foundCount = 0;
    for (const fqn of item.expectedChunkIds) {
      if (context.includes(fqn)) {
        foundCount++;
      }
    }

    const recall = foundCount / item.expectedChunkIds.length;
    totalRecall += recall;

    console.log(`  Recall: ${(recall * 100).toFixed(1)}% (${foundCount}/${item.expectedChunkIds.length})`);
  }

  const meanRecall = (totalRecall / GOLDEN_SET.length) * 100;
  console.log(chalk.bold.green(`\nMean Recall: ${meanRecall.toFixed(1)}%`));
  
  if (meanRecall >= 85) {
    console.log(chalk.bold.green("Result: PASS (Target > 85%)"));
  } else {
    console.log(chalk.bold.yellow("Result: FAIL (Target > 85%) - Tuning needed."));
  }
}
```

## File: context-engine-vscode/src/commands/queryContext.ts

### context-engine-vscode.src.commands.queryContext.registerQueryContext (lines 10-70)
```typescript
async function registerQueryContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.query', async () => {
    const editor = vscode.window.activeTextEditor;
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    // 1. Get query text (selection or input box)
    let query = editor?.document.getText(editor.selection);
    if (!query || query.trim() === '') {
      query = await vscode.window.showInputBox({
        prompt: 'Enter your code query',
        placeHolder: 'e.g., How is auth handled?'
      });
    }

    if (!query) return;

    // 2. Determine anchor file (current file)
    const activeFile = editor?.document.uri.fsPath;
    const args = ['query', query];
    if (activeFile) {
      args.push('--file', activeFile);
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Querying Context...",
    }, async () => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });

        // 3. Handle result options
        const action = await vscode.window.showQuickPick(
          ['Copy to Clipboard', 'Open in Panel', 'Insert at Cursor'],
          { placeHolder: 'Query complete! What would you like to do?' }
        );

        if (action === 'Copy to Clipboard') {
          await vscode.env.clipboard.writeText(result.stdout);
          vscode.window.showInformationMessage('Context copied to clipboard.');
        } else if (action === 'Open in Panel') {
          ContextPanel.show(result.stdout);
        } else if (action === 'Insert at Cursor' && editor) {
          editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, result.stdout);
          });
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Query failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
```

## File: context-engine-vscode/src/providers/contextPanel.ts

### context-engine-vscode.src.providers.contextPanel.ContextPanel (lines 3-119)
```typescript
Class: ContextPanel
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.currentPanel (lines 4-4)
```typescript
public static currentPanel: ContextPanel | undefined
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.show (lines 15-37)
```typescript
public static show(context: string) {
    const column = vscode.window.activeTextEditor
      ? vscode.window.activeTextEditor.viewColumn
      : undefined;

    if (ContextPanel.currentPanel) {
      ContextPanel.currentPanel._panel.reveal(column);
      ContextPanel.currentPanel._update(context);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      'contextPanel',
      'Context Output',
      vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
      }
    );

    ContextPanel.currentPanel = new ContextPanel(panel, context);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.dispose (lines 43-52)
```typescript
public dispose() {
    ContextPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) {
        x.dispose();
      }
    }
  }
```

## File: src/graph/symbolTable.ts

### src.graph.symbolTable.SymbolMetadata (lines 3-6)
```typescript
interface SymbolMetadata {
  chunkId: string;
  filePath: string;
}
```

### src.graph.symbolTable.SymbolTable (lines 8-40)
```typescript
Class: SymbolTable
Inheritance: 
Docstring: N/A
Methods:

```

## File: src/types.ts

### src.types.Chunk (lines 13-27)
```typescript
interface Chunk {
  id: string;                  // stable hash of filePath + symbolFQN
  fqn: string;                 // fully qualified name: module.ClassName.methodName
  shortName: string;
  chunkType: ChunkType;
  chunkLevel: ChunkLevel;
  parentId: string | null;     // null for top-level, container chunk ID for methods
  filePath: string;            // relative to project root
  startLine: number;
  endLine: number;
  rawText: string;
  docstring: string | null;
  exported: boolean;
  language: string;
}
```

### src.types.SourceFile (lines 49-54)
```typescript
interface SourceFile {
  absolutePath: string;
  relativePath: string;
  language: string;
  hash: string;
}
```

### src.types.Manifest (lines 56-58)
```typescript
interface Manifest {
  files: Record<string, string>; // relativePath -> hash
}
```

## File: scratch/testProject.ts

### scratch.testProject.testProject (lines 18-74)
```typescript
async function testProject() {
  console.log(chalk.bold.blue(`\n=== Testing AI Context Generator Pipeline on ${path.basename(rootDir)} ===`));
  console.log(chalk.dim(`Project Root: ${rootDir}\n`));

  // 1. Walk the project
  console.log(chalk.cyan(`Step 1: Walking project...`));
  const files = await walkProject(rootDir);
  console.log(chalk.green(`✓ Found ${files.length} source files.\n`));

  const symbolTable = new SymbolTable();
  const graphStore = new GraphStore();
  graphStore.clear();

  const allChunks = [];
  const allRefs = [];

  // 2. Chunk each file
  console.log(chalk.cyan(`Step 2: Parsing and Chunking...`));
  
  for (const file of files) {
    process.stdout.write(chalk.dim(`  Processing ${file.relativePath}... `));
    try {
      const { chunks, refs } = await chunkFile(file);
      allChunks.push(...chunks);
      allRefs.push(...refs);
      
      for (const chunk of chunks) {
        symbolTable.addChunk(chunk);
      }
      
      console.log(chalk.green(`${chunks.length} chunks`));
    } catch (error) {
      console.log(chalk.red(`FAILED`));
      console.error(error);
    }
  }

  // 3. Resolve Edges
  console.log(chalk.cyan(`\nStep 3: Resolving Edges...`));
  const resolver = new EdgeResolver(symbolTable);
  const edges = resolver.resolveEdges(allRefs, allChunks);
  console.log(chalk.green(`✓ Resolved ${edges.length} edges from ${allRefs.length} raw references.`));

  // 4. Persistence
  console.log(chalk.cyan(`\nStep 4: Persisting to SQLite...`));
  graphStore.insertChunks(allChunks);
  graphStore.insertEdges(edges);
  graphStore.insertUnresolvedRefs(allRefs.filter(r => !edges.find(e => e.fromChunkId === r.fromChunkId && e.toChunkId === r.rawReference))); // Simplified
  console.log(chalk.green(`✓ Data saved to .context-engine/graph.db`));

  console.log(chalk.bold.blue(`\n=== Summary ===`));
  console.log(`Total Files indexed: ${files.length}`);
  console.log(`Total Semantic Chunks: ${allChunks.length}`);
  console.log(`Total Resolved Edges: ${edges.length}`);
  console.log(`Total Unresolved Refs: ${allRefs.length - edges.length}`);
  console.log(chalk.bold.green(`\nPipeline test successful! ready for Phase 5 (Embeddings).\n`));
}
```

## File: context-engine-vscode/src/extension.ts

### context-engine-vscode.src.extension.statusBar (lines 10-10)
```typescript
let statusBar: StatusBarProvider;
```

### context-engine-vscode.src.extension.activate (lines 12-44)
```typescript
async function activate(context: vscode.ExtensionContext) {
  // Output Channel
  outputChannel = vscode.window.createOutputChannel('Context Engine');
  context.subscriptions.push(outputChannel);

  // Status Bar
  statusBar = new StatusBarProvider(context);

  console.log('AI Context Generator is now active!');

  // CLI Installer Check
  const isInstalled = await checkCliInstallation();
  if (isInstalled) {
    outputChannel.appendLine('✓ Context Engine CLI detected and ready.');
    
    // Initial State Check
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (workspaceFolders) {
      const dbPath = path.join(workspaceFolders[0].uri.fsPath, '.context-engine');
      try {
        await vscode.workspace.fs.stat(vscode.Uri.file(dbPath));
        statusBar.updateState('Ready');
      } catch {
        statusBar.updateState('Not Indexed');
      }
    }
  }

  // Register All Commands
  await registerIndexProject(context);
  await registerGenerateContext(context);
  await registerQueryContext(context);
}
```

### context-engine-vscode.src.extension.getStatusBar (lines 50-52)
```typescript
function getStatusBar(): StatusBarProvider {
  return statusBar;
}
```

### context-engine-vscode.src.extension.deactivate (lines 54-54)
```typescript
function deactivate() {}
```

## File: src/utils/hasher.ts

### src.utils.hasher.computeHash (lines 7-10)
```typescript
async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
}
```

## File: src/git/gitContext.ts

### src.git.gitContext.getRecentChanges (lines 6-14)
```typescript
function getRecentChanges(limit: number = 20): string[] {
  try {
    const output = execSync(`git log -n ${limit} --name-only --pretty=format:`, { encoding: "utf-8" });
    const files = output.split("\n").map(f => f.trim()).filter(Boolean);
    return Array.from(new Set(files));
  } catch (error) {
    return [];
  }
}
```



```

## File: commands.txt

### commands (lines 1-16)
```text

1st step to create embeddings : 
context-engine index . --with-embeddings 
or context-engine index ./app/frontend ./app/backend --with-embeddings

2nd step to retrieve relevant code by vector search nlp :
context-engine query "how is auth handled in this codebase?"

3rd step create codebase.md :
context-engine generate .

4th step create a graph for understanding :
context-engine viz . --html

5th for specific query to be stored in file :
context-engine query "how is auth handled" > auth-context.md
```

## File: context-engine-vscode/package.json

### context-engine-vscode.package (lines 1-104)
```json
{
  "name": "context-engine-vscode",
  "displayName": "AI Context Generator",
  "description": "Explains and retrieves code context using AI Context Generator",
  "version": "0.0.1",
  "publisher": "nikhil",
  "engines": {
    "vscode": "^1.85.0"
  },
  "categories": [
    "Other"
  ],
  "activationEvents": [
    "workspaceContains:.context-engine.json"
  ],
  "main": "./out/extension.js",
  "contributes": {
    "commands": [
      {
        "command": "context-engine.index",
        "title": "Context Engine: Index Project"
      },
      {
        "command": "context-engine.indexWithEmbeddings",
        "title": "Context Engine: Index Project with Embeddings"
      },
      {
        "command": "context-engine.query",
        "title": "Context Engine: Query Context"
      },
      {
        "command": "context-engine.generate",
        "title": "Context Engine: Generate CODEBASE.md"
      }
    ],
    "keybindings": [
      {
        "key": "ctrl+shift+q",
        "mac": "cmd+shift+q",
        "command": "context-engine.query"
      },
      {
        "key": "ctrl+shift+g",
        "mac": "cmd+shift+g",
        "command": "context-engine.generate"
      }
    ],
    "menus": {
      "editor/context": [
        {
          "command": "context-engine.query",
          "group": "context-engine@1",
          "when": "editorHasSelection"
        }
      ],
      "explorer/context": [
        {
          "command": "context-engine.index",
          "group": "context-engine@1",
          "when": "explorerResourceIsFolder"
        },
        {
          "command": "context-engine.generate",
          "group": "context-engine@2",
          "when": "explorerResourceIsFolder"
        }
      ]
    },
    "configuration": {
      "title": "AI Context Generator",
      "properties": {
        "context-engine.cliPath": {
          "type": "string",
          "default": "context-engine",
          "description": "Path to the context-engine CLI executable"
        },
        "context-engine.autoIndex": {
          "type": "boolean",
          "default": true,
          "description": "Automatically index the project on startup if .context-engine.json exists"
        }
      }
    }
  },
  "scripts": {
    "vscode:prepublish": "npm run build",
    "compile": "tsc -p ./",
    "watch": "tsc -watch -p ./",
    "build": "esbuild src/extension.ts --bundle --outfile=out/extension.js --external:vscode --platform=node --target=node18",
    "pretest": "npm run compile && npm run lint",
    "lint": "eslint src --ext ts",
    "test": "node ./out/test/runTest.js"
  },
  "devDependencies": {
    "@types/node": "18.x",
    "@types/vscode": "^1.85.0",
    "@typescript-eslint/eslint-plugin": "^6.19.1",
    "@typescript-eslint/parser": "^6.19.1",
    "esbuild": "^0.20.2",
    "eslint": "^8.56.0",
    "typescript": "^5.3.3"
  }
}

```

## File: context-engine-vscode/src/commands/generateContext.ts

### context-engine-vscode.src.commands.generateContext.registerGenerateContext (lines 10-43)
```typescript
async function registerGenerateContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.generate', async (uri?: vscode.Uri) => {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = uri ? uri.fsPath : workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Generating Context File...",
    }, async () => {
      try {
        const result = await runEngine(['generate'], rootDir, (line) => {
          outputChannel.append(line);
        });

        // Open the generated file
        const outputPath = path.join(rootDir, 'CODEBASE.md');
        const doc = await vscode.workspace.openTextDocument(outputPath);
        await vscode.window.showTextDocument(doc, vscode.ViewColumn.Beside);

        if (result.stderr.includes('compact mode')) {
          vscode.window.showWarningMessage('Context generated in compact mode. Try indexing with embeddings for more detail.');
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Generation failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
```

## File: context-engine-vscode/src/commands/indexProject.ts

### context-engine-vscode.src.commands.indexProject.registerIndexProject (lines 9-55)
```typescript
async function registerIndexProject(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.index', async (uriOrOptions?: vscode.Uri | { withEmbeddings?: boolean }) => {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
      vscode.window.showErrorMessage('No workspace folder open.');
      return;
    }

    // Determine targeting: either the right-clicked folder or the workspace root
    let rootDir = workspaceFolders[0].uri.fsPath;
    let withEmbeddings = false;

    if (uriOrOptions instanceof vscode.Uri) {
      rootDir = uriOrOptions.fsPath;
    } else if (uriOrOptions && typeof uriOrOptions === 'object' && 'withEmbeddings' in uriOrOptions) {
      withEmbeddings = !!uriOrOptions.withEmbeddings;
    }

    const outputChannel = getOutputChannel();
    const args = ['index'];
    if (withEmbeddings) {
      args.push('--with-embeddings');
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: withEmbeddings ? "Indexing with Embeddings..." : "Indexing Folder...",
      cancellable: false
    }, async (progress) => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });
        vscode.window.showInformationMessage('✓ Indexing complete.');
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Indexing failed: ${error.message}`);
      }
    });
  });

  const disposableEmbeddings = vscode.commands.registerCommand('context-engine.indexWithEmbeddings', () => {
    return vscode.commands.executeCommand('context-engine.index', { withEmbeddings: true });
  });

  context.subscriptions.push(disposable, disposableEmbeddings);
}
```

## File: context-engine-vscode/src/commands/queryContext.ts

### context-engine-vscode.src.commands.queryContext.registerQueryContext (lines 10-70)
```typescript
async function registerQueryContext(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('context-engine.query', async () => {
    const editor = vscode.window.activeTextEditor;
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) return;

    const rootDir = workspaceFolders[0].uri.fsPath;
    const outputChannel = getOutputChannel();

    // 1. Get query text (selection or input box)
    let query = editor?.document.getText(editor.selection);
    if (!query || query.trim() === '') {
      query = await vscode.window.showInputBox({
        prompt: 'Enter your code query',
        placeHolder: 'e.g., How is auth handled?'
      });
    }

    if (!query) return;

    // 2. Determine anchor file (current file)
    const activeFile = editor?.document.uri.fsPath;
    const args = ['query', query];
    if (activeFile) {
      args.push('--file', activeFile);
    }

    await vscode.window.withProgress({
      location: vscode.ProgressLocation.Notification,
      title: "Querying Context...",
    }, async () => {
      try {
        const result = await runEngine(args, rootDir, (line) => {
          outputChannel.append(line);
        });

        // 3. Handle result options
        const action = await vscode.window.showQuickPick(
          ['Copy to Clipboard', 'Open in Panel', 'Insert at Cursor'],
          { placeHolder: 'Query complete! What would you like to do?' }
        );

        if (action === 'Copy to Clipboard') {
          await vscode.env.clipboard.writeText(result.stdout);
          vscode.window.showInformationMessage('Context copied to clipboard.');
        } else if (action === 'Open in Panel') {
          ContextPanel.show(result.stdout);
        } else if (action === 'Insert at Cursor' && editor) {
          editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, result.stdout);
          });
        }
      } catch (error: any) {
        outputChannel.show();
        vscode.window.showErrorMessage(`Query failed: ${error.message}`);
      }
    });
  });

  context.subscriptions.push(disposable);
}
```

## File: context-engine-vscode/src/engine/installer.ts

### context-engine-vscode.src.engine.installer.checkCliInstallation (lines 8-33)
```typescript
async function checkCliInstallation(): Promise<boolean> {
    try {
        // Run help to check if binary is accessible
        await runEngine(['--help'], process.cwd());
        return true;
    } catch (error) {
        const installAction = 'Install Now';
        const setPathAction = 'Set Path';
        
        const result = await vscode.window.showErrorMessage(
            'Context Engine CLI not found. Please install it globally or set the executable path in settings.',
            installAction,
            setPathAction
        );

        if (result === installAction) {
            const terminal = vscode.window.createTerminal('Install Context Engine');
            terminal.show();
            terminal.sendText('npm install -g context-engine');
        } else if (result === setPathAction) {
            vscode.commands.executeCommand('workbench.action.openSettings', 'context-engine.cliPath');
        }
        
        return false;
    }
}
```

## File: context-engine-vscode/src/engine/runner.ts

### context-engine-vscode.src.engine.runner.execAsync (lines 7-7)
```typescript
const execAsync = promisify(exec);
```

### context-engine-vscode.src.engine.runner.RunResult (lines 9-12)
```typescript
interface RunResult {
  stdout: string;
  stderr: string;
}
```

### context-engine-vscode.src.engine.runner.runEngine (lines 18-56)
```typescript
async function runEngine(
  args: string[],
  cwd: string,
  onStderr?: (line: string) => void
): Promise<RunResult> {
  const cliPath = await getCliPath(cwd);
  
  return new Promise((resolve, reject) => {
    // On Windows, we might need shell: true depending on how it's installed
    const process = spawn(cliPath, args, { cwd, shell: true });
    
    let stdout = "";
    let stderr = "";

    process.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    process.stderr.on("data", (data) => {
      const line = data.toString();
      stderr += line;
      if (onStderr) {
        onStderr(line);
      }
    });

    process.on("close", (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        reject(new Error(`Context Engine CLI failed with code ${code}\n${stderr}`));
      }
    });

    process.on("error", (err) => {
      reject(new Error(`Failed to start Context Engine CLI: ${err.message}`));
    });
  });
}
```

### context-engine-vscode.src.engine.runner.getCliPath (lines 62-78)
```typescript
async function getCliPath(workspaceRoot: string): Promise<string> {
  // 1. Check settings
  const config = vscode.workspace.getConfiguration("context-engine");
  const settingsPath = config.get<string>("cliPath");
  if (settingsPath && settingsPath !== "context-engine") {
    return settingsPath;
  }

  // 2. Check local node_modules
  const localBin = path.join(workspaceRoot, "node_modules", ".bin", "context-engine");
  if (await fileExists(localBin)) {
    return localBin;
  }

  // 3. Fallback to system PATH (default)
  return "context-engine";
}
```

### context-engine-vscode.src.engine.runner.fileExists (lines 80-87)
```typescript
async function fileExists(filePath: string): Promise<boolean> {
  try {
    await vscode.workspace.fs.stat(vscode.Uri.file(filePath));
    return true;
  } catch {
    return false;
  }
}
```

## File: context-engine-vscode/src/extension.ts

### context-engine-vscode.src.extension.outputChannel (lines 9-9)
```typescript
let outputChannel: vscode.OutputChannel;
```

### context-engine-vscode.src.extension.statusBar (lines 10-10)
```typescript
let statusBar: StatusBarProvider;
```

### context-engine-vscode.src.extension.activate (lines 12-44)
```typescript
async function activate(context: vscode.ExtensionContext) {
  // Output Channel
  outputChannel = vscode.window.createOutputChannel('Context Engine');
  context.subscriptions.push(outputChannel);

  // Status Bar
  statusBar = new StatusBarProvider(context);

  console.log('AI Context Generator is now active!');

  // CLI Installer Check
  const isInstalled = await checkCliInstallation();
  if (isInstalled) {
    outputChannel.appendLine('✓ Context Engine CLI detected and ready.');
    
    // Initial State Check
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (workspaceFolders) {
      const dbPath = path.join(workspaceFolders[0].uri.fsPath, '.context-engine');
      try {
        await vscode.workspace.fs.stat(vscode.Uri.file(dbPath));
        statusBar.updateState('Ready');
      } catch {
        statusBar.updateState('Not Indexed');
      }
    }
  }

  // Register All Commands
  await registerIndexProject(context);
  await registerGenerateContext(context);
  await registerQueryContext(context);
}
```

### context-engine-vscode.src.extension.getOutputChannel (lines 46-48)
```typescript
function getOutputChannel(): vscode.OutputChannel {
	return outputChannel;
}
```

### context-engine-vscode.src.extension.getStatusBar (lines 50-52)
```typescript
function getStatusBar(): StatusBarProvider {
  return statusBar;
}
```

### context-engine-vscode.src.extension.deactivate (lines 54-54)
```typescript
function deactivate() {}
```

## File: context-engine-vscode/src/providers/contextPanel.ts

### context-engine-vscode.src.providers.contextPanel.ContextPanel (lines 3-119)
```typescript
Class: ContextPanel
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.currentPanel (lines 4-4)
```typescript
public static currentPanel: ContextPanel | undefined
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._panel (lines 5-5)
```typescript
private readonly _panel: vscode.WebviewPanel
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._disposables (lines 6-6)
```typescript
private _disposables: vscode.Disposable[] = []
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.constructor (lines 8-13)
```typescript
private constructor(panel: vscode.WebviewPanel, context: string) {
    this._panel = panel;
    this._update(context);

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.show (lines 15-37)
```typescript
public static show(context: string) {
    const column = vscode.window.activeTextEditor
      ? vscode.window.activeTextEditor.viewColumn
      : undefined;

    if (ContextPanel.currentPanel) {
      ContextPanel.currentPanel._panel.reveal(column);
      ContextPanel.currentPanel._update(context);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      'contextPanel',
      'Context Output',
      vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
      }
    );

    ContextPanel.currentPanel = new ContextPanel(panel, context);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._update (lines 39-41)
```typescript
private _update(context: string) {
    this._panel.webview.html = this._getHtmlForWebview(context);
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel.dispose (lines 43-52)
```typescript
public dispose() {
    ContextPanel.currentPanel = undefined;
    this._panel.dispose();
    while (this._disposables.length) {
      const x = this._disposables.pop();
      if (x) {
        x.dispose();
      }
    }
  }
```

### context-engine-vscode.src.providers.contextPanel.ContextPanel._getHtmlForWebview (lines 54-118)
```typescript
private _getHtmlForWebview(content: string) {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: var(--vscode-font-family);
            color: var(--vscode-editor-foreground);
            background-color: var(--vscode-editor-background);
            padding: 20px;
            line-height: 1.6;
          }
          pre {
            background-color: var(--vscode-textPreformat-background);
            color: var(--vscode-textPreformat-foreground);
            padding: 15px;
            border-radius: 6px;
            overflow-x: auto;
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: var(--vscode-editor-font-family);
            font-size: var(--vscode-editor-font-size);
          }
          .toolbar {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            position: sticky;
            top: 0;
            background: var(--vscode-editor-background);
            padding: 10px 0;
            border-bottom: 1px solid var(--vscode-panel-border);
          }
          button {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 6px 12px;
            cursor: pointer;
            border-radius: 2px;
          }
          button:hover {
            background: var(--vscode-button-hoverBackground);
          }
        </style>
      </head>
      <body>
        <div class="toolbar">
          <button onclick="copyContent()">Copy All</button>
        </div>
        <pre id="content">${content}</pre>
        <script>
          const vscode = acquireVsCodeApi();
          function copyContent() {
            const text = document.getElementById('content').innerText;
            navigator.clipboard.writeText(text);
            // Optionally notify VS Code
          }
        </script>
      </body>
      </html>
    `;
  }
```

## File: context-engine-vscode/src/providers/statusBar.ts

### context-engine-vscode.src.providers.statusBar.StatusBarProvider (lines 4-44)
```typescript
Class: StatusBarProvider
Inheritance: 
Docstring: N/A
Methods:

```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider._statusBarItem (lines 5-5)
```typescript
private _statusBarItem: vscode.StatusBarItem
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider.constructor (lines 7-14)
```typescript
constructor(context: vscode.ExtensionContext) {
    this._statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    this._statusBarItem.command = 'context-engine.index';
    context.subscriptions.push(this._statusBarItem);
    
    this.updateState('Not Indexed');
    this._setupWatcher();
  }
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider.updateState (lines 16-35)
```typescript
public updateState(state: 'Ready' | 'Stale' | 'Not Indexed') {
    switch (state) {
      case 'Ready':
        this._statusBarItem.text = `$(database) Context Engine: Ready`;
        this._statusBarItem.tooltip = 'Project is indexed and up to date';
        this._statusBarItem.backgroundColor = undefined;
        break;
      case 'Stale':
        this._statusBarItem.text = `$(warning) Context Engine: Stale`;
        this._statusBarItem.tooltip = 'Files have changed. Click to re-index.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        break;
      case 'Not Indexed':
        this._statusBarItem.text = `$(x) Context Engine: Not Indexed`;
        this._statusBarItem.tooltip = 'No index found. Click to index project.';
        this._statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        break;
    }
    this._statusBarItem.show();
  }
```

### context-engine-vscode.src.providers.statusBar.StatusBarProvider._setupWatcher (lines 37-43)
```typescript
private _setupWatcher() {
    const watcher = vscode.workspace.createFileSystemWatcher('**/*.{ts,js,py,rs}');
    
    watcher.onDidChange(() => this.updateState('Stale'));
    watcher.onDidCreate(() => this.updateState('Stale'));
    watcher.onDidDelete(() => this.updateState('Stale'));
  }
```

## File: context-engine-vscode/tsconfig.json

### context-engine-vscode.tsconfig (lines 1-25)
```json
{
  "compilerOptions": {
    "module": "NodeNext",
    "target": "ES2022",
    "outDir": "out",
    "lib": [
      "ES2022"
    ],
    "sourceMap": true,
    "rootDir": "src",
    "strict": true,
    "noImplicitAny": true,
    "moduleResolution": "NodeNext",
    "esModuleInterop": true,
    "types": [
      "node",
      "vscode"
    ]
  },
  "exclude": [
    "node_modules",
    ".vscode-test"
  ]
}

```

## File: embedding.md

### embedding (lines 1-1376)
```markdown

> cli@1.0.0 dev
> tsx src/cli/index.ts query how file parsing works?

## File: src/graph/edgeResolver.ts

### src.graph.edgeResolver.EdgeResolver (lines 4-70)
```typescript
Class: EdgeResolver
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.edgeResolver.EdgeResolver.resolveEdges (lines 10-43)
```typescript
public resolveEdges(unresolvedRefs: UnresolvedRef[], allChunks: Chunk[]): Edge[] {
    const edges: Edge[] = [];
    
    // Group chunks by file for faster per-file lookup
    const chunksByFile = new Map<string, Chunk[]>();
    for (const chunk of allChunks) {
      if (!chunksByFile.has(chunk.filePath)) chunksByFile.set(chunk.filePath, []);
      chunksByFile.get(chunk.filePath)!.push(chunk);
    }

    // Prepare a mapping of short names to list of chunk IDs globally
    const globalShortNameMap = new Map<string, string[]>();
    for (const [fqn, meta] of this.symbolTable.globalTable) {
      const shortName = fqn.split(".").pop()!;
      if (!globalShortNameMap.has(shortName)) globalShortNameMap.set(shortName, []);
      globalShortNameMap.get(shortName)!.push(meta.chunkId);
    }

    for (const ref of unresolvedRefs) {
      const fromChunk = allChunks.find(c => c.id === ref.fromChunkId);
      if (!fromChunk) continue;

      const targetId = this.resolveRef(ref, fromChunk, globalShortNameMap);
      if (targetId) {
        edges.push({
          fromChunkId: ref.fromChunkId,
          toChunkId: targetId,
          edgeType: "calls", // Default for now
        });
      }
    }

    return edges;
  }
```

### src.graph.edgeResolver.EdgeResolver.resolveRef (lines 45-69)
```typescript
private resolveRef(ref: UnresolvedRef, fromChunk: Chunk, globalShortNameMap: Map<string, string[]>): string | null {
    const raw = ref.rawReference;

    // 1. Imports (Placeholder: for now we skip complex import resolution)
    
    // 2. Per-file symbol table (internal short name match)
    const fileMap = this.symbolTable.perFileTable.get(fromChunk.filePath);
    if (fileMap && fileMap.has(raw)) {
      return fileMap.get(raw)!;
    }

    // 3. Global symbol table (direct FQN match)
    const globalMeta = this.symbolTable.globalTable.get(raw);
    if (globalMeta) {
      return globalMeta.chunkId;
    }

    // 4. Globally unique short name match
    const matches = globalShortNameMap.get(raw);
    if (matches && matches.length === 1) {
      return matches[0]!;
    }

    return null;
  }
```

## File: src/types.ts

### src.types.ChunkType (lines 1-7)
```typescript
type ChunkType =
  | "function"
  | "class_container"
  | "method"
  | "interface"
  | "type_definition"
  | "import_block";
```

### src.types.ChunkLevel (lines 9-9)
```typescript
type ChunkLevel = "top_level" | "container" | "member";
```

### src.types.Chunk (lines 13-27)
```typescript
interface Chunk {
  id: string;                  // stable hash of filePath + symbolFQN
  fqn: string;                 // fully qualified name: module.ClassName.methodName
  shortName: string;
  chunkType: ChunkType;
  chunkLevel: ChunkLevel;
  parentId: string | null;     // null for top-level, container chunk ID for methods
  filePath: string;            // relative to project root
  startLine: number;
  endLine: number;
  rawText: string;
  docstring: string | null;
  exported: boolean;
  language: string;
}
```

### src.types.Edge (lines 29-33)
```typescript
interface Edge {
  fromChunkId: string;
  toChunkId: string;
  edgeType: EdgeType;
}
```

### src.types.UnresolvedRef (lines 35-38)
```typescript
interface UnresolvedRef {
  fromChunkId: string;
  rawReference: string;
}
```

### src.types.ScoredChunk (lines 40-47)
```typescript
interface ScoredChunk {
  chunk: Chunk;
  score: number;
  vectorScore: number;
  graphProximity: number;
  gitBoost: number;
  alwaysInclude: boolean;      // true for parent containers of retrieved members
}
```

### src.types.SourceFile (lines 49-54)
```typescript
interface SourceFile {
  absolutePath: string;
  relativePath: string;
  language: string;
  hash: string;
}
```

### src.types.Manifest (lines 56-58)
```typescript
interface Manifest {
  files: Record<string, string>; // relativePath -> hash
}
```

## File: src/embeddings/geminiClient.ts

### src.embeddings.geminiClient.embedChunks (lines 57-89)
```typescript
async function embedChunks(chunks: Chunk[]): Promise<EmbeddedChunk[]> {
  const { model } = getClient();
  const results: EmbeddedChunk[] = [];
  const batchSize = 100;

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    await rateLimit();

    try {
      const response = await retryWithBackoff(() => model.batchEmbedContents({
        requests: batch.map(chunk => ({
          content: { role: "user", parts: [{ text: chunk.rawText }] },
          taskType: "RETRIEVAL_DOCUMENT" as any,
          title: chunk.fqn,
        })),
      }));

      if (response.embeddings) {
        response.embeddings.forEach((emb, index) => {
          results.push({
            chunkId: batch[index]!.id,
            vector: normalize(emb.values),
          });
        });
      }
    } catch (error) {
      console.error("Embedding batch failed comprehensively:", error);
    }
  }

  return results;
}
```

### src.embeddings.geminiClient.EmbeddedChunk (lines 91-94)
```typescript
interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}
```

## File: src/graph/graphStore.ts

### src.graph.graphStore.GraphStore (lines 6-135)
```typescript
Class: GraphStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.graphStore.GraphStore.db (lines 7-7)
```typescript
private db: Database.Database
```

### src.graph.graphStore.GraphStore.insertChunks (lines 67-94)
```typescript
public insertChunks(chunks: Chunk[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO chunks (id, fqn, short_name, chunk_type, chunk_level, parent_id, file_path, start_line, end_line, raw_text, docstring, exported, language)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Chunk[]) => {
      for (const item of items) {
        insert.run(
          item.id,
          item.fqn,
          item.shortName,
          item.chunkType,
          item.chunkLevel,
          item.parentId,
          item.filePath,
          item.startLine,
          item.endLine,
          item.rawText,
          item.docstring,
          item.exported ? 1 : 0,
          item.language
        );
      }
    });

    transaction(chunks);
  }
```

## File: src/graph/symbolTable.ts

### src.graph.symbolTable.SymbolMetadata (lines 3-6)
```typescript
interface SymbolMetadata {
  chunkId: string;
  filePath: string;
}
```

### src.graph.symbolTable.SymbolTable (lines 8-40)
```typescript
Class: SymbolTable
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.symbolTable.SymbolTable.globalTable (lines 10-10)
```typescript
public globalTable = new Map<string, SymbolMetadata>()
```

### src.graph.symbolTable.SymbolTable.addChunk (lines 18-31)
```typescript
public addChunk(chunk: Chunk) {
    // Add to global table
    this.globalTable.set(chunk.fqn, {
      chunkId: chunk.id,
      filePath: chunk.filePath,
    });

    // Add to per-file table
    if (!this.perFileTable.has(chunk.filePath)) {
      this.perFileTable.set(chunk.filePath, new Map<string, string>());
    }
    const fileMap = this.perFileTable.get(chunk.filePath)!;
    fileMap.set(chunk.shortName, chunk.id);
  }
```

## File: src/graph/traversal.ts

### src.graph.traversal.getDependencies (lines 7-47)
```typescript
function getDependencies(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      // Map DB fields to Chunk interface
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get outbound edges
      const dependencies = db.prepare(`
        SELECT to_chunk_id FROM edges 
        WHERE from_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { to_chunk_id: string }[];

      for (const dep of dependencies) {
        if (!visited.has(dep.to_chunk_id)) {
          queue.push({ id: dep.to_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.getDependents (lines 52-91)
```typescript
function getDependents(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get inbound edges
      const dependents = db.prepare(`
        SELECT from_chunk_id FROM edges 
        WHERE to_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { from_chunk_id: string }[];

      for (const dep of dependents) {
        if (!visited.has(dep.from_chunk_id)) {
          queue.push({ id: dep.from_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.mapDbRowToChunk (lines 93-109)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/retrieval/assembler.ts

### src.retrieval.assembler.expandGraph (lines 9-43)
```typescript
function expandGraph(
  candidates: Map<string, ScoredChunk>,
  budget: number,
  db: Database
): Map<string, ScoredChunk> {
  const edgeTypes = ["calls", "extends", "implements"] as any;
  
  for (let depth = 1; depth <= 3; depth++) {
    const currentTokens = Array.from(candidates.values()).reduce((sum, c) => sum + countTokens(c.chunk.rawText), 0);
    if (currentTokens > budget * 0.5) break;

    const proximity = depth === 1 ? 1.0 : (depth === 2 ? 0.6 : 0.3);
    const newNeighbors: Chunk[] = [];

    for (const scored of Array.from(candidates.values())) {
      newNeighbors.push(...getDependencies(scored.chunk.id, 1, edgeTypes, db));
      newNeighbors.push(...getDependents(scored.chunk.id, 1, edgeTypes, db));
    }

    for (const chunk of newNeighbors) {
      if (!candidates.has(chunk.id)) {
        candidates.set(chunk.id, {
          chunk,
          score: 0,
          vectorScore: 0,
          graphProximity: proximity,
          gitBoost: 0,
          alwaysInclude: false,
        });
      }
    }
  }

  return candidates;
}
```

### src.retrieval.assembler.assembleContext (lines 48-107)
```typescript
function assembleContext(
  sortedChunks: ScoredChunk[],
  budget: number,
  db: Database
): string {
  let currentTokens = 0;
  const included = new Map<string, Chunk>();

  // 1. Always include parents/containers first
  for (const sc of sortedChunks) {
    if (sc.alwaysInclude) {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 2. Include other chunks greedily
  for (const sc of sortedChunks) {
    if (included.has(sc.chunk.id)) continue;

    if (sc.chunk.chunkType === "class_container") {
      // If it's a container, we include it and its top 2 methods if they were found
      // For simplicity, we just include the container for now as requested
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    } else {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 3. Format as Markdown
  const filesMap = new Map<string, Chunk[]>();
  for (const chunk of Array.from(included.values())) {
    if (!filesMap.has(chunk.filePath)) filesMap.set(chunk.filePath, []);
    filesMap.get(chunk.filePath)!.push(chunk);
  }

  let output = "";
  for (const [filePath, chunks] of Array.from(filesMap.entries())) {
    output += `## File: ${filePath}\n\n`;
    for (const chunk of chunks.sort((a, b) => a.startLine - b.startLine)) {
      output += `### ${chunk.fqn} (lines ${chunk.startLine}-${chunk.endLine})\n`;
      output += "```" + chunk.language + "\n";
      output += chunk.rawText + "\n";
      output += "```\n\n";
    }
  }

  return output;
}
```

## File: src/retrieval/queryEngine.ts

### src.retrieval.queryEngine.retrieveContext (lines 12-87)
```typescript
async function retrieveContext(
  query: string,
  options: QueryOptions,
  db: Database,
  rootDir: string = "."
): Promise<string> {
  // 1. Vector Search
  const queryVector = await embedQuery(query);
  const vectorStore = new VectorStore(10000, rootDir);
  await vectorStore.init();
  const searchResults = vectorStore.search(queryVector, options.topK);

  const candidates = new Map<string, ScoredChunk>();

  // Fetch metadata from SQLite
  for (const res of searchResults) {
    if (!res.chunkId) continue;
    const chunkRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(res.chunkId) as any;
    if (chunkRow) {
      const chunk = mapDbRowToChunk(chunkRow);
      candidates.set(chunk.id, {
        chunk,
        score: 0,
        vectorScore: 1 - res.score, // HNSW distances to similarity
        graphProximity: 0,
        gitBoost: 0,
        alwaysInclude: false,
      });

      // 7.3 Parent Context Injection
      if (chunk.parentId) {
        const parentRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(chunk.parentId) as any;
        if (parentRow) {
          const parent = mapDbRowToChunk(parentRow);
          candidates.set(parent.id, {
            chunk: parent,
            score: 0,
            vectorScore: 0,
            graphProximity: 0,
            gitBoost: 0,
            alwaysInclude: true,
          });
        }
      }
    }
  }

  // 7.4 Adaptive Graph Expansion
  expandGraph(candidates, options.tokenBudget, db);

  // 7.5 Git Priority Boost
  const recentFiles = new Set(getRecentChanges());
  for (const sc of Array.from(candidates.values())) {
    if (recentFiles.has(sc.chunk.filePath)) {
      sc.gitBoost = 0.5;
    }
    if (options.anchorFile && sc.chunk.filePath === options.anchorFile) {
      sc.gitBoost = 1.0;
    }
  }

  // 7.6 Scoring & Ranking
  const scoredList = Array.from(candidates.values()).map(sc => {
    sc.score = calculateFinalScore(sc, options.weights);
    return sc;
  });

  scoredList.sort((a, b) => {
    if (a.alwaysInclude && !b.alwaysInclude) return -1;
    if (!a.alwaysInclude && b.alwaysInclude) return 1;
    return b.score - a.score;
  });

  // 7.7 Token Budget Assembly
  return assembleContext(scoredList, options.tokenBudget, db);
}
```

### src.retrieval.queryEngine.mapDbRowToChunk (lines 89-105)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/walker/languageDetector.ts

### src.walker.languageDetector.LANGUAGE_MAP (lines 4-17)
```typescript
const LANGUAGE_MAP: Record<string, string> = {
  ".ts": "typescript",
  ".tsx": "tsx",
  ".js": "javascript",
  ".jsx": "javascript",
  ".py": "python",
  ".rs": "rust",
  ".go": "go",
  ".java": "java",
  ".cpp": "cpp",
  ".c": "c",
  ".rb": "ruby",
  ".php": "php",
};
```

### src.walker.languageDetector.detectLanguage (lines 23-33)
```typescript
function detectLanguage(filePath: string): string | null {
  const ext = path.extname(filePath).toLowerCase();
  const lang = LANGUAGE_MAP[ext];

  if (!lang) {
    process.stderr.write(chalk.yellow(`Warning: Unknown file extension "${ext}" for ${filePath}. Skipping.\n`));
    return null;
  }

  return lang;
}
```

## File: src/walker/fileWalker.ts

### src.walker.fileWalker.loadManifest (lines 47-55)
```typescript
async function loadManifest(rootDir: string): Promise<Manifest> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return JSON.parse(content) as Manifest;
  } catch (error) {
    return { files: {} };
  }
}
```

### src.walker.fileWalker.saveManifest (lines 60-65)
```typescript
async function saveManifest(rootDir: string, manifest: Manifest): Promise<void> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  const dir = path.dirname(fullPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(fullPath, JSON.stringify(manifest, null, 2), "utf-8");
}
```

### src.walker.fileWalker.walkProject (lines 70-121)
```typescript
async function walkProject(rootDir: string): Promise<SourceFile[]> {
  const ig = ignore().add(DEFAULT_IGNORE);
  
  // Load .contextignore if present
  try {
    const contextIgnorePath = path.join(rootDir, ".contextignore");
    const contextIgnoreContent = await fs.readFile(contextIgnorePath, "utf-8");
    ig.add(contextIgnoreContent);
  } catch (error) {
    // .contextignore not found, ignore
  }

  // Find all files
  const entries = await fg("**/*", {
    cwd: rootDir,
    absolute: true,
    dot: true,
  });

  const manifest = await loadManifest(rootDir);
  const sourceFiles: SourceFile[] = [];

  for (const absolutePath of entries) {
    const relativePath = path.relative(rootDir, absolutePath);
    
    // Skip ignored files
    if (ig.ignores(relativePath)) {
      continue;
    }

    // Detect language
    const language = detectLanguage(absolutePath);
    if (!language) {
      continue;
    }

    // Check hash
    const hash = await computeHash(absolutePath);
    const oldHash = manifest.files[relativePath];

    if (!oldHash || oldHash !== hash) {
      sourceFiles.push({
        absolutePath,
        relativePath,
        language,
        hash,
      });
    }
  }

  return sourceFiles;
}
```

## File: src/parser/languages/python.ts

### src.parser.languages.python.PythonDefinition (lines 11-53)
```typescript
const PythonDefinition: LanguageDefinition = {
  name: "python",
  containerTypes: ["class_definition"],
  memberTypes: ["function_definition"], // Inside class, it's a method
  topLevelTypes: [
    "function_definition",
    "import_from_statement",
    "import_statement",
    "expression_statement", // Could be global variables
  ],
  getFQN: (node, parentFQN) => {
    const nameNode = node.childForFieldName("name");
    const name = nameNode ? nameNode.text : "anonymous";
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    // Python docstrings are usually the first string expression in the body
    const body = node.childForFieldName("body");
    if (body) {
      const firstChild = body.child(0);
      if (firstChild && firstChild.type === "expression_statement") {
        const stringNode = firstChild.child(0);
        if (stringNode && stringNode.type === "string") {
          return stringNode.text;
        }
      }
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/languages/typescript.ts

### src.parser.languages.typescript.TypeScriptDefinition (lines 11-65)
```typescript
const TypeScriptDefinition: LanguageDefinition = {
  name: "typescript",
  containerTypes: ["class_declaration"],
  memberTypes: ["method_definition", "public_field_definition"],
  topLevelTypes: [
    "function_declaration",
    "interface_declaration",
    "type_alias_declaration",
    "import_declaration",
    "lexical_declaration",
  ],
  getFQN: (node, parentFQN) => {
    let name = "anonymous";
    if (node.type === "lexical_declaration") {
      // Find the first variable name
      const declarator = node.namedChildren.find((c: any) => c.type === "variable_declarator");
      if (declarator) {
        name = declarator.childForFieldName("name")?.text || "anonymous";
      }
    } else {
      const nameNode = node.childForFieldName("name");
      if (nameNode) name = nameNode.text;
    }

    if (name === "anonymous") {
      name = `anonymous_${node.startPosition.row + 1}`;
    }
    
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    let target = node;
    if (node.parent && node.parent.type === "export_statement") {
      target = node.parent;
    }
    let prev = target.previousNamedSibling;
    if (prev && prev.type === "comment") {
      return prev.text;
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier" || n.type === "type_identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: scratch/testProject.ts

### scratch.testProject.testProject (lines 18-74)
```typescript
async function testProject() {
  console.log(chalk.bold.blue(`\n=== Testing AI Context Generator Pipeline on ${path.basename(rootDir)} ===`));
  console.log(chalk.dim(`Project Root: ${rootDir}\n`));

  // 1. Walk the project
  console.log(chalk.cyan(`Step 1: Walking project...`));
  const files = await walkProject(rootDir);
  console.log(chalk.green(`✓ Found ${files.length} source files.\n`));

  const symbolTable = new SymbolTable();
  const graphStore = new GraphStore();
  graphStore.clear();

  const allChunks = [];
  const allRefs = [];

  // 2. Chunk each file
  console.log(chalk.cyan(`Step 2: Parsing and Chunking...`));
  
  for (const file of files) {
    process.stdout.write(chalk.dim(`  Processing ${file.relativePath}... `));
    try {
      const { chunks, refs } = await chunkFile(file);
      allChunks.push(...chunks);
      allRefs.push(...refs);
      
      for (const chunk of chunks) {
        symbolTable.addChunk(chunk);
      }
      
      console.log(chalk.green(`${chunks.length} chunks`));
    } catch (error) {
      console.log(chalk.red(`FAILED`));
      console.error(error);
    }
  }

  // 3. Resolve Edges
  console.log(chalk.cyan(`\nStep 3: Resolving Edges...`));
  const resolver = new EdgeResolver(symbolTable);
  const edges = resolver.resolveEdges(allRefs, allChunks);
  console.log(chalk.green(`✓ Resolved ${edges.length} edges from ${allRefs.length} raw references.`));

  // 4. Persistence
  console.log(chalk.cyan(`\nStep 4: Persisting to SQLite...`));
  graphStore.insertChunks(allChunks);
  graphStore.insertEdges(edges);
  graphStore.insertUnresolvedRefs(allRefs.filter(r => !edges.find(e => e.fromChunkId === r.fromChunkId && e.toChunkId === r.rawReference))); // Simplified
  console.log(chalk.green(`✓ Data saved to .context-engine/graph.db`));

  console.log(chalk.bold.blue(`\n=== Summary ===`));
  console.log(`Total Files indexed: ${files.length}`);
  console.log(`Total Semantic Chunks: ${allChunks.length}`);
  console.log(`Total Resolved Edges: ${edges.length}`);
  console.log(`Total Unresolved Refs: ${allRefs.length - edges.length}`);
  console.log(chalk.bold.green(`\nPipeline test successful! ready for Phase 5 (Embeddings).\n`));
}
```

## File: src/cli/commands/index.ts

### src.cli.commands.index.registerIndexCommand (lines 13-99)
```typescript
function registerIndexCommand(program: Command) {
  program
    .command("index [rootDirs...]")
    .description("Index one or more codebases into a unified store")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirs, options) => {
      const roots = rootDirs.length > 0 ? rootDirs.map(r => path.resolve(r)) : [process.cwd()];
      const start = Date.now();
      
      // Use the first root as the primary project root for storing metadata
      const primaryRoot = roots[0];
      const config = await loadConfig(primaryRoot);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(primaryRoot, apiKey);
        }
      }

      console.error(chalk.cyan(`Indexing ${roots.length} root(s)...`));
      
      const allFiles = [];
      for (const root of roots) {
        const files = await walkProject(root);
        allFiles.push(...files);
      }
      
      console.error(chalk.green(`✓ Found ${allFiles.length} changed files across all roots.`));

      const symbolTable = new SymbolTable();
      const dbPath = path.join(primaryRoot, ".context-engine/graph.db");
      const graphStore = new GraphStore(dbPath);
      const allChunks = [];
      const allRefs = [];

      // 2. Parse & Chunk
      for (const file of allFiles) {
        const { chunks, refs } = await chunkFile(file);
        allChunks.push(...chunks);
        allRefs.push(...refs);
        for (const chunk of chunks) {
          symbolTable.addChunk(chunk);
        }
      }

      // 3. Resolve Graph
      const resolver = new EdgeResolver(symbolTable);
      const edges = resolver.resolveEdges(allRefs, allChunks);
      
      graphStore.insertChunks(allChunks);
      graphStore.insertEdges(edges);
      graphStore.insertUnresolvedRefs(allRefs);

      // 4. Embeddings
      let embeddingCount = 0;
      if (options.withEmbeddings) {
        console.error(chalk.cyan("Generating embeddings..."));
        const embeddings = await embedChunks(allChunks);
        embeddingCount = embeddings.length;
        const vectorStore = new VectorStore(1000000, primaryRoot);
        await vectorStore.init();
        await vectorStore.addChunks(embeddings);
        await vectorStore.save();
      }

      // 5. Manifest update (Simplified for multi-root: manifest in primaryRoot only)
      const manifest = { files: {} as Record<string, string> };
      for (const file of allFiles) {
        manifest.files[file.relativePath] = file.hash;
      }
      await saveManifest(primaryRoot, manifest);

      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.error(chalk.bold.green("\nIndex Summary:"));
      console.error(`- Roots indexed: ${roots.length}`);
      console.error(`- Files scanned: ${allFiles.length}`);
      console.error(`- Chunks extracted: ${allChunks.length}`);
      console.error(`- Graph edges built: ${edges.length}`);
      if (options.withEmbeddings) console.error(`- Embeddings generated: ${embeddingCount}`);
      console.error(`- Time taken: ${duration}s`);
    });
}
```

## File: scratch/testChunker.ts

### scratch.testChunker.exampleFile (lines 6-11)
```typescript
const exampleFile = {
  absolutePath: path.resolve(__dirname, "../scratch/testClass.ts"),
  relativePath: "scratch/testClass.ts",
  language: "typescript",
  hash: "dummy",
};
```

### scratch.testChunker.test (lines 13-24)
```typescript
async function test() {
  console.log(`Chunking ${exampleFile.relativePath}...`);
  const { chunks, refs } = await chunkFile(exampleFile);
  console.log(`Found ${chunks.length} chunks and ${refs.length} refs.`);
  
  chunks.forEach(c => {
    console.log(`\n--- Chunk: ${c.fqn} [${c.chunkLevel}] ---`);
    console.log(`Type: ${c.chunkType}`);
    console.log(`Lines: ${c.startLine}-${c.endLine}`);
    console.log(`Summary/Text: ${c.rawText.substring(0, 200)}...`);
  });
}
```

## File: src/embeddings/hnswIndex.ts

### src.embeddings.hnswIndex.DIMENSION (lines 6-6)
```typescript
const DIMENSION = 3072;
```

### src.embeddings.hnswIndex.VectorMeta (lines 8-12)
```typescript
interface VectorMeta {
  labels: Record<number, string>; // label -> chunkId
  chunkIdToLabel: Record<string, number>; // chunkId -> label
  nextLabel: number;
}
```

### src.embeddings.hnswIndex.VectorStore (lines 14-106)
```typescript
Class: VectorStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.embeddings.hnswIndex.VectorStore.meta (lines 16-16)
```typescript
private meta: VectorMeta
```

## File: src/utils/tokenCounter.ts

### src.utils.tokenCounter.countTokens (lines 8-10)
```typescript
function countTokens(text: string): number {
  return encoding.encode(text).length;
}
```

## File: src/cli/commands/generate.ts

### src.cli.commands.generate.registerGenerateCommand (lines 9-45)
```typescript
function registerGenerateCommand(program: Command) {
  program
    .command("generate [rootDir]")
    .description("Generate CODEBASE.md context file")
    .option("--output <path>", "Output file path")
    .option("--compact", "Force compact mode (containers only)")
    .option("--full", "Force full mode regardless of token count")
    .option("--budget <tokens>", "Token threshold for auto-compact", "80000")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const config = await loadConfig(rootDir);
      
      const outputPath = options.output || config.outputFile || "CODEBASE.md";
      const budget = parseInt(options.budget || config.budget);
      const mode = options.compact ? "compact" : (options.full ? "full" : "auto");

      console.error(chalk.cyan(`Generating context to ${outputPath}...`));
      
      const result = await generateFullContext(
        path.join(rootDir, ".context-engine/graph.db"),
        path.join(rootDir, outputPath),
        budget,
        mode
      );

      console.error(chalk.green(`✓ Context generated successfully.`));
      console.error(`- Tokens: ${result.tokens}`);
      console.error(`- Mode: ${result.mode}`);

      // 9.5 Token Efficiency
      const db = new Database(path.join(rootDir, ".context-engine/graph.db"));
      const allChunks = db.prepare("SELECT raw_text FROM chunks").all() as { raw_text: string }[];
      const totalSourceTokens = allChunks.reduce((sum, c) => sum + countTokens(c.raw_text), 0);
      const efficiency = ((result.tokens / totalSourceTokens) * 100).toFixed(1);
      console.error(`- Efficiency: ${efficiency}% of total indexed code`);
    });
}
```

## File: context-engine-vscode/src/engine/runner.ts

### context-engine-vscode.src.engine.runner.getCliPath (lines 62-78)
```typescript
async function getCliPath(workspaceRoot: string): Promise<string> {
  // 1. Check settings
  const config = vscode.workspace.getConfiguration("context-engine");
  const settingsPath = config.get<string>("cliPath");
  if (settingsPath && settingsPath !== "context-engine") {
    return settingsPath;
  }

  // 2. Check local node_modules
  const localBin = path.join(workspaceRoot, "node_modules", ".bin", "context-engine");
  if (await fileExists(localBin)) {
    return localBin;
  }

  // 3. Fallback to system PATH (default)
  return "context-engine";
}
```

### context-engine-vscode.src.engine.runner.fileExists (lines 80-87)
```typescript
async function fileExists(filePath: string): Promise<boolean> {
  try {
    await vscode.workspace.fs.stat(vscode.Uri.file(filePath));
    return true;
  } catch {
    return false;
  }
}
```

## File: src/parser/symbolExtractor.ts

### src.parser.symbolExtractor.getFileFQNPrefix (lines 7-14)
```typescript
function getFileFQNPrefix(relativePath: string): string {
  const parts = relativePath.split(path.sep);
  const fileName = parts.pop() || "";
  const baseName = fileName.replace(/\.[^/.]+$/, ""); // Strip extension
  
  const fqnParts = [...parts, baseName].filter(Boolean);
  return fqnParts.join(".");
}
```

## File: scratch/testGrammars.ts

### scratch.testGrammars.parser (lines 9-9)
```typescript
const parser = new Parser();
```

## File: src/parser/chunker.ts

### src.parser.chunker.parsers (lines 11-11)
```typescript
const parsers: Record<string, Parser> = {};
```

### src.parser.chunker.getParser (lines 13-37)
```typescript
function getParser(language: string): Parser | null {
  if (parsers[language]) return parsers[language];

  const parser = new Parser();
  try {
    switch (language) {
      case "typescript":
        parser.setLanguage(TS.typescript as any);
        break;
      case "tsx":
        parser.setLanguage(TS.tsx as any);
        break;
      case "python":
        parser.setLanguage(Python as any);
        break;
      default:
        return null;
    }
    parsers[language] = parser;
    return parser;
  } catch (error) {
    console.error(`Failed to load grammar for ${language}:`, error);
    return null;
  }
}
```

### src.parser.chunker.generateId (lines 39-41)
```typescript
function generateId(filePath: string, fqn: string): string {
  return createHash("md5").update(`${filePath}:${fqn}`).digest("hex");
}
```

### src.parser.chunker.chunkFile (lines 43-126)
```typescript
async function chunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  const parser = getParser(file.language);
  if (!parser) return { chunks: [], refs: [] };

  const chunks: Chunk[] = [];
  const refs: UnresolvedRef[] = [];

  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const tree = parser.parse(content);
    const root = tree.rootNode;

    const langDef = file.language === "python" ? PythonDefinition : TypeScriptDefinition;
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);

    function processNode(node: Parser.SyntaxNode, parentId: string | null, parentFQN: string) {
      const type = node.type;
      let currentChunk: Chunk | null = null;

      const isContainer = langDef.containerTypes.includes(type);
      const isMember = langDef.memberTypes.includes(type) && parentId !== null;
      const isTopLevel = langDef.topLevelTypes.includes(type) && parentId === null;

      if (isContainer || isMember || isTopLevel) {
        const fqn = langDef.getFQN(node, parentFQN);
        const id = generateId(file.relativePath, fqn);
        const shortName = node.childForFieldName("name")?.text || "anonymous";
        const docstring = langDef.getDocstring(node);
        
        let chunkType: ChunkType = "function";
        if (isContainer) chunkType = "class_container";
        else if (isMember) chunkType = "method";
        else if (type.includes("interface")) chunkType = "interface";
        else if (type.includes("type")) chunkType = "type_definition";
        else if (type.includes("import")) chunkType = "import_block";

        const chunkLevel: ChunkLevel = isMember ? "member" : (isContainer ? "container" : "top_level");

        let rawText = node.text;
        if (isContainer) {
          const extendsClause = node.namedChildren.find(c => c.type === "extends_clause")?.text || "";
          const implementsClause = node.namedChildren.find(c => c.type === "implements_clause")?.text || "";
          const inheritance = [extendsClause, implementsClause].filter(Boolean).join(" ");
          
          const methodsSummary: string[] = [];
          for (const child of node.namedChildren) {
            if (langDef.memberTypes.includes(child.type)) {
              const methodName = child.childForFieldName("name")?.text || "anonymous";
              const methodDoc = langDef.getDocstring(child);
              methodsSummary.push(`- ${methodName}${methodDoc ? `: ${methodDoc}` : ""}`);
            }
          }
          rawText = `Class: ${shortName}\nInheritance: ${inheritance}\nDocstring: ${docstring || "N/A"}\nMethods:\n${methodsSummary.join("\n")}`;
        }

        currentChunk = {
          id, fqn, shortName, chunkType, chunkLevel, parentId,
          filePath: file.relativePath,
          startLine: node.startPosition.row + 1,
          endLine: node.endPosition.row + 1,
          rawText, docstring,
          exported: true, language: file.language,
        };

        chunks.push(currentChunk);

        const nodeRefs = langDef.getReferences(node);
        nodeRefs.forEach(ref => {
          refs.push({ fromChunkId: id, rawReference: ref });
        });
      }

      for (const child of node.namedChildren) {
        processNode(child, currentChunk ? currentChunk.id : parentId, currentChunk ? currentChunk.fqn : parentFQN);
      }
    }

    processNode(root, null, fileFQNPrefix);
  } catch (error) {
    console.error(`Warning: Failed to parse ${file.relativePath}. Skipping. Error: ${error}`);
  }

  return { chunks, refs };
}
```

## File: scratch/testClass.ts

### scratch.testClass.TestClass (lines 4-16)
```typescript
Class: TestClass
Inheritance: 
Docstring: /**
 * This is a test class
 */
Methods:

```

## File: src/generator/fileGenerator.ts

### src.generator.fileGenerator.generateFullContext (lines 9-52)
```typescript
async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  // For token counting we still need the content in memory for now, 
  // but we write it out efficiently.
  let contentBuffer = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  const stream = fs.createWriteStream(outputPath);
  stream.write("# Project Context\n\n");

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    let fileHeader = `## File: ${filePath}\n\n`;
    stream.write(fileHeader);
    contentBuffer += fileHeader;

    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      let chunkContent = `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      chunkContent += "```" + c.language + "\n";
      chunkContent += c.raw_text + "\n";
      chunkContent += "```\n\n";
      
      stream.write(chunkContent);
      contentBuffer += chunkContent;
    }
  }

  stream.end();

  const tokens = countTokens(contentBuffer);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  return { tokens, mode: mode === "auto" ? "full" : mode };
}
```

## File: src/utils/hasher.ts

### src.utils.hasher.computeHash (lines 7-10)
```typescript
async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
}
```



```

## File: installation-guide.md

### installation-guide (lines 1-77)
```markdown
# Installation and Setup Guide

To run the **Context Engine** project on any computer, follow these steps. This project is a Node.js-based CLI tool with native dependencies, so you'll need a standard development environment.

## 1. Prerequisites
Ensure you have the following installed:
*   **Node.js**: Version 18 or higher (Recommended: v20+).
*   **Package Manager**: `npm`, `yarn`, or `bun`.
*   **Build Tools** (Required for native dependencies like `tree-sitter` and `hnswlib`):
    *   **macOS**: `xcode-select --install`
    *   **Windows**: `npm install --global windows-build-tools` or install Visual Studio with "Desktop development with C++".
    *   **Linux**: `sudo apt install build-essential python3`

## 2. Setup and Installation
1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd cli
    ```
2.  **Install dependencies**:
    Using `npm`:
    ```bash
    npm install
    ```
    *Note: The project also supports `bun` (`bun install`) as mentioned in the README.*
3.  **Configure Environment Variables (Optional)**:
    Previously, a Google Gemini API key was required. The project now uses **local embeddings** by default. If you still wish to use Gemini for other LLM-related tasks, create a `.env` file:
    ```bash
    GEMINI_API_KEY=your_api_key_here
    ```

## 3. Building the Project
The project is written in TypeScript and must be compiled to JavaScript before running the production build:
```bash
npm run build
```
This generates the output in the `dist/` directory.

## 4. Running the CLI
You can run the project in two ways:

### A. Development Mode (Directly from TS)
Use `tsx` to run the source files without a manual build step:
```bash
npm run dev -- index  # To index a project
```

### B. Production Mode (Compiled JS)
Run the compiled entry point:
```bash
node dist/cli/index.js index
```

### C. Global Installation (Recommended)
Link the package to your system to use the `context-engine` command anywhere:
```bash
npm link
# Now you can run:
context-engine index
```

## 5. Common Commands
Once installed, you can use the following core commands:
*   `context-engine index`: Analyzes the current directory and builds a semantic graph.
*   `context-engine query "How is auth handled?"`: Ask questions about your codebase.
*   `context-engine generate`: Creates a comprehensive `CODEBASE.md` file.
*   `context-engine watch`: Monitors file changes and updates the index in real-time.
*   `context-engine viz`: Opens a visual representation of your codebase architecture.

---

## VS Code Extension
If you want to use the VS Code extension included in the repo (`context-engine-vscode/`):
1.  Open the `context-engine-vscode` folder in VS Code.
2.  Press `F5` to launch a new VS Code window with the extension loaded.
3.  Ensure the CLI is installed globally (`npm link`) for the extension to work.

```

## File: package.json

### package (lines 1-42)
```json
{
  "name": "cli",
  "version": "1.0.0",
  "type": "module",
  "private": true,
  "scripts": {
    "build": "tsc",
    "dev": "tsx src/cli/index.ts",
    "start": "node dist/cli/index.js"
  },
  "bin": {
    "context-engine": "./dist/cli/index.js"
  },
  "devDependencies": {
    "@types/better-sqlite3": "^7.6.13",
    "@types/bun": "latest",
    "@types/node": "^25.6.0"
  },
  "peerDependencies": {
    "typescript": "^6.0.3"
  },
  "dependencies": {
    "@google/generative-ai": "^0.24.1",
    "@xenova/transformers": "^2.17.2",
    "better-sqlite3": "^12.9.0",
    "chalk": "^5.6.2",
    "chokidar": "^5.0.0",
    "commander": "^14.0.3",
    "dotenv": "^17.4.2",
    "fast-glob": "^3.3.3",
    "hnswlib-node": "^3.0.0",
    "ignore": "^7.0.5",
    "tiktoken": "^1.0.22",
    "tree-sitter": "^0.25.0",
    "tree-sitter-python": "^0.25.0",
    "tree-sitter-rust": "^0.24.0",
    "tree-sitter-typescript": "^0.23.2",
    "tsx": "^4.21.0"
  },
  "packageManager": "yarn@1.22.22+sha512.a6b2f7906b721bba3d67d4aff083df04dad64c399707841b7acf00f6b133b7ac24255f2652fa22ae3534329dc6180534e98d17432037ff6fd140556e2bb3137e"
}

```

## File: scratch/listModels.ts

### scratch.listModels.genAI (lines 4-4)
```typescript
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
```

### scratch.listModels.listModels (lines 6-14)
```typescript
async function listModels() {
  const models = await genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy model to get list
  // Wait, the SDK doesn't have a direct listModels method on the client instance the same way Python does.
  // We use the REST API or the generativeAI object's fetch method.
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
}
```

## File: scratch/testChunker.ts

### scratch.testChunker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testChunker.exampleFile (lines 6-11)
```typescript
const exampleFile = {
  absolutePath: path.resolve(__dirname, "../scratch/testClass.ts"),
  relativePath: "scratch/testClass.ts",
  language: "typescript",
  hash: "dummy",
};
```

### scratch.testChunker.test (lines 13-24)
```typescript
async function test() {
  console.log(`Chunking ${exampleFile.relativePath}...`);
  const { chunks, refs } = await chunkFile(exampleFile);
  console.log(`Found ${chunks.length} chunks and ${refs.length} refs.`);
  
  chunks.forEach(c => {
    console.log(`\n--- Chunk: ${c.fqn} [${c.chunkLevel}] ---`);
    console.log(`Type: ${c.chunkType}`);
    console.log(`Lines: ${c.startLine}-${c.endLine}`);
    console.log(`Summary/Text: ${c.rawText.substring(0, 200)}...`);
  });
}
```

## File: scratch/testClass.ts

### scratch.testClass.TestClass (lines 4-16)
```typescript
Class: TestClass
Inheritance: 
Docstring: /**
 * This is a test class
 */
Methods:

```

### scratch.testClass.TestClass.constructor (lines 5-7)
```typescript
constructor(public name: string) {
    super();
  }
```

### scratch.testClass.TestClass.testMethod (lines 12-15)
```typescript
public testMethod(arg: string): number {
    console.log(this.name, arg);
    return 42;
  }
```

### scratch.testClass.standalone (lines 18-20)
```typescript
function standalone() {
  return "hello";
}
```

## File: scratch/testGrammars.ts

### scratch.testGrammars.parser (lines 9-9)
```typescript
const parser = new Parser();
```

## File: scratch/testHNSW.ts

### scratch.testHNSW.index (lines 4-4)
```typescript
const index = new hnswlib.HierarchicalNSW("ip", 768);
```

### scratch.testHNSW.v1 (lines 8-8)
```typescript
const v1 = new Array(768).fill(0).map(() => Math.random());
```

## File: scratch/testProject.ts

### scratch.testProject.__dirname (lines 11-11)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testProject.rootDir (lines 14-16)
```typescript
const rootDir = process.argv[2] 
  ? path.resolve(process.argv[2]) 
  : path.resolve(__dirname, "..");
```

### scratch.testProject.testProject (lines 18-74)
```typescript
async function testProject() {
  console.log(chalk.bold.blue(`\n=== Testing AI Context Generator Pipeline on ${path.basename(rootDir)} ===`));
  console.log(chalk.dim(`Project Root: ${rootDir}\n`));

  // 1. Walk the project
  console.log(chalk.cyan(`Step 1: Walking project...`));
  const files = await walkProject(rootDir);
  console.log(chalk.green(`✓ Found ${files.length} source files.\n`));

  const symbolTable = new SymbolTable();
  const graphStore = new GraphStore();
  graphStore.clear();

  const allChunks = [];
  const allRefs = [];

  // 2. Chunk each file
  console.log(chalk.cyan(`Step 2: Parsing and Chunking...`));
  
  for (const file of files) {
    process.stdout.write(chalk.dim(`  Processing ${file.relativePath}... `));
    try {
      const { chunks, refs } = await chunkFile(file);
      allChunks.push(...chunks);
      allRefs.push(...refs);
      
      for (const chunk of chunks) {
        symbolTable.addChunk(chunk);
      }
      
      console.log(chalk.green(`${chunks.length} chunks`));
    } catch (error) {
      console.log(chalk.red(`FAILED`));
      console.error(error);
    }
  }

  // 3. Resolve Edges
  console.log(chalk.cyan(`\nStep 3: Resolving Edges...`));
  const resolver = new EdgeResolver(symbolTable);
  const edges = resolver.resolveEdges(allRefs, allChunks);
  console.log(chalk.green(`✓ Resolved ${edges.length} edges from ${allRefs.length} raw references.`));

  // 4. Persistence
  console.log(chalk.cyan(`\nStep 4: Persisting to SQLite...`));
  graphStore.insertChunks(allChunks);
  graphStore.insertEdges(edges);
  graphStore.insertUnresolvedRefs(allRefs.filter(r => !edges.find(e => e.fromChunkId === r.fromChunkId && e.toChunkId === r.rawReference))); // Simplified
  console.log(chalk.green(`✓ Data saved to .context-engine/graph.db`));

  console.log(chalk.bold.blue(`\n=== Summary ===`));
  console.log(`Total Files indexed: ${files.length}`);
  console.log(`Total Semantic Chunks: ${allChunks.length}`);
  console.log(`Total Resolved Edges: ${edges.length}`);
  console.log(`Total Unresolved Refs: ${allRefs.length - edges.length}`);
  console.log(chalk.bold.green(`\nPipeline test successful! ready for Phase 5 (Embeddings).\n`));
}
```

## File: scratch/testWalker.ts

### scratch.testWalker.__dirname (lines 5-5)
```typescript
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

### scratch.testWalker.rootDir (lines 6-6)
```typescript
const rootDir = path.resolve(__dirname, "..");
```

### scratch.testWalker.test (lines 8-15)
```typescript
async function test() {
  console.log(`Walking project in ${rootDir}...`);
  const files = await walkProject(rootDir);
  console.log(`Found ${files.length} new/changed source files:`);
  files.forEach(f => {
    console.log(` - [${f.language}] ${f.relativePath} (${f.hash})`);
  });
}
```

## File: scripts/eval.ts

### scripts.eval.GoldenQuery (lines 6-9)
```typescript
interface GoldenQuery {
  query: string;
  expectedChunkIds: string[];
}
```

### scripts.eval.GOLDEN_SET (lines 11-21)
```typescript
const GOLDEN_SET: GoldenQuery[] = [
  {
    query: "How do I calculate file hashes?",
    expectedChunkIds: ["src.utils.hasher.computeHash"], // Simplified: using FQNs as a proxy for IDs for readability
  },
  {
    query: "How does the file walker handle ignoring files?",
    expectedChunkIds: ["src.walker.fileWalker.walkProject", "src.walker.fileWalker.DEFAULT_IGNORE"],
  },
  // ... Imagine 25-30 more here
];
```

### scripts.eval.runEval (lines 23-70)
```typescript
async function runEval() {
  const rootDir = process.cwd();
  const config = await loadConfig(rootDir);
  const db = new Database(".context-engine/graph.db");

  console.log(chalk.bold.blue("\n=== Starting Retrieval Evaluation ===\n"));

  let totalRecall = 0;

  for (const item of GOLDEN_SET) {
    console.log(`Query: "${item.query}"`);
    
    // We need to resolve FQNs to IDs for the eval
    const expectedIds = item.expectedChunkIds.map(fqn => {
      const row = db.prepare("SELECT id FROM chunks WHERE fqn = ?").get(fqn) as any;
      return row ? row.id : fqn;
    });

    const context = await retrieveContext(item.query, {
      tokenBudget: 16000,
      topK: 20,
      weights: config.scoringWeights!,
    }, db);

    // Check if expected IDs/FQNs appear in the context
    // This is a bit coarse (string matching) but works for a quick eval
    let foundCount = 0;
    for (const fqn of item.expectedChunkIds) {
      if (context.includes(fqn)) {
        foundCount++;
      }
    }

    const recall = foundCount / item.expectedChunkIds.length;
    totalRecall += recall;

    console.log(`  Recall: ${(recall * 100).toFixed(1)}% (${foundCount}/${item.expectedChunkIds.length})`);
  }

  const meanRecall = (totalRecall / GOLDEN_SET.length) * 100;
  console.log(chalk.bold.green(`\nMean Recall: ${meanRecall.toFixed(1)}%`));
  
  if (meanRecall >= 85) {
    console.log(chalk.bold.green("Result: PASS (Target > 85%)"));
  } else {
    console.log(chalk.bold.yellow("Result: FAIL (Target > 85%) - Tuning needed."));
  }
}
```

## File: src/cli/commands/generate.ts

### src.cli.commands.generate.registerGenerateCommand (lines 9-45)
```typescript
function registerGenerateCommand(program: Command) {
  program
    .command("generate [rootDir]")
    .description("Generate CODEBASE.md context file")
    .option("--output <path>", "Output file path")
    .option("--compact", "Force compact mode (containers only)")
    .option("--full", "Force full mode regardless of token count")
    .option("--budget <tokens>", "Token threshold for auto-compact", "80000")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const config = await loadConfig(rootDir);
      
      const outputPath = options.output || config.outputFile || "CODEBASE.md";
      const budget = parseInt(options.budget || config.budget);
      const mode = options.compact ? "compact" : (options.full ? "full" : "auto");

      console.error(chalk.cyan(`Generating context to ${outputPath}...`));
      
      const result = await generateFullContext(
        path.join(rootDir, ".context-engine/graph.db"),
        path.join(rootDir, outputPath),
        budget,
        mode
      );

      console.error(chalk.green(`✓ Context generated successfully.`));
      console.error(`- Tokens: ${result.tokens}`);
      console.error(`- Mode: ${result.mode}`);

      // 9.5 Token Efficiency
      const db = new Database(path.join(rootDir, ".context-engine/graph.db"));
      const allChunks = db.prepare("SELECT raw_text FROM chunks").all() as { raw_text: string }[];
      const totalSourceTokens = allChunks.reduce((sum, c) => sum + countTokens(c.raw_text), 0);
      const efficiency = ((result.tokens / totalSourceTokens) * 100).toFixed(1);
      console.error(`- Efficiency: ${efficiency}% of total indexed code`);
    });
}
```

## File: src/cli/commands/index.ts

### src.cli.commands.index.registerIndexCommand (lines 13-99)
```typescript
function registerIndexCommand(program: Command) {
  program
    .command("index [rootDirs...]")
    .description("Index one or more codebases into a unified store")
    .option("--with-embeddings", "Generate Gemini embeddings and build HNSW index")
    .option("--force", "Re-index all files regardless of hash manifest")
    .action(async (rootDirs, options) => {
      const roots = rootDirs.length > 0 ? rootDirs.map(r => path.resolve(r)) : [process.cwd()];
      const start = Date.now();
      
      // Use the first root as the primary project root for storing metadata
      const primaryRoot = roots[0];
      const config = await loadConfig(primaryRoot);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(primaryRoot, apiKey);
        }
      }

      console.error(chalk.cyan(`Indexing ${roots.length} root(s)...`));
      
      const allFiles = [];
      for (const root of roots) {
        const files = await walkProject(root);
        allFiles.push(...files);
      }
      
      console.error(chalk.green(`✓ Found ${allFiles.length} changed files across all roots.`));

      const symbolTable = new SymbolTable();
      const dbPath = path.join(primaryRoot, ".context-engine/graph.db");
      const graphStore = new GraphStore(dbPath);
      const allChunks = [];
      const allRefs = [];

      // 2. Parse & Chunk
      for (const file of allFiles) {
        const { chunks, refs } = await chunkFile(file);
        allChunks.push(...chunks);
        allRefs.push(...refs);
        for (const chunk of chunks) {
          symbolTable.addChunk(chunk);
        }
      }

      // 3. Resolve Graph
      const resolver = new EdgeResolver(symbolTable);
      const edges = resolver.resolveEdges(allRefs, allChunks);
      
      graphStore.insertChunks(allChunks);
      graphStore.insertEdges(edges);
      graphStore.insertUnresolvedRefs(allRefs);

      // 4. Embeddings
      let embeddingCount = 0;
      if (options.withEmbeddings) {
        console.error(chalk.cyan("Generating embeddings..."));
        const embeddings = await embedChunks(allChunks);
        embeddingCount = embeddings.length;
        const vectorStore = new VectorStore(1000000, primaryRoot);
        await vectorStore.init();
        await vectorStore.addChunks(embeddings);
        await vectorStore.save();
      }

      // 5. Manifest update (Simplified for multi-root: manifest in primaryRoot only)
      const manifest = { files: {} as Record<string, string> };
      for (const file of allFiles) {
        manifest.files[file.relativePath] = file.hash;
      }
      await saveManifest(primaryRoot, manifest);

      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.error(chalk.bold.green("\nIndex Summary:"));
      console.error(`- Roots indexed: ${roots.length}`);
      console.error(`- Files scanned: ${allFiles.length}`);
      console.error(`- Chunks extracted: ${allChunks.length}`);
      console.error(`- Graph edges built: ${edges.length}`);
      if (options.withEmbeddings) console.error(`- Embeddings generated: ${embeddingCount}`);
      console.error(`- Time taken: ${duration}s`);
    });
}
```

## File: src/cli/commands/query.ts

### src.cli.commands.query.registerQueryCommand (lines 8-65)
```typescript
function registerQueryCommand(program: Command) {
  program
    .command("query <query>")
    .description("Retrieve relevant context for a query")
    .option("--file <path>", "Anchor retrieval to a specific file")
    .option("--budget <tokens>", "Token budget for assembled context", "16000")
    .option("--top-k <n>", "Number of vector search candidates", "20")
    .option("--format <fmt>", "Output format: text or json", "text")
    .action(async (query, options) => {
      const rootDir = process.cwd();
      const config = await loadConfig(rootDir);

      // Handle API Key
      const apiKey = options.apiKey || program.opts().apiKey || config.apiKey;
      if (apiKey) {
        process.env.GEMINI_API_KEY = apiKey;
        if (options.apiKey || program.opts().apiKey) {
          const { saveApiKey } = await import("../../utils/configLoader.js");
          await saveApiKey(rootDir, apiKey);
        }
      }

      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const db = new Database(dbPath);

      const queryOptions = {
        tokenBudget: parseInt(options.budget || config.queryBudget),
        topK: parseInt(options.topK || config.topK),
        anchorFile: options.file,
        weights: config.scoringWeights!,
      };

      try {
        const context = await retrieveContext(query, queryOptions, db, rootDir);
        if (options.format === "json") {
          console.log(JSON.stringify({ query, context }));
        } else {
          console.log(context);
          
          // 9.5 Token Efficiency
          const { countTokens } = await import("../../utils/tokenCounter.js");
          const retrievalTokens = countTokens(context);
          const outputPath = path.join(rootDir, config.outputFile || "CODEBASE.md");
          try {
            const staticContent = await fs.readFile(outputPath, "utf-8");
            const staticTokens = countTokens(staticContent);
            const efficiency = ((retrievalTokens / staticTokens) * 100).toFixed(1);
            process.stderr.write(`- Retrieval Efficiency: ${efficiency}% of static context (${retrievalTokens} / ${staticTokens} tokens)\n`);
          } catch {
            process.stderr.write(`- Retrieval Tokens: ${retrievalTokens}\n`);
          }
        }
      } catch (error) {
        process.stderr.write(`Query failed: ${error}\n`);
        process.exit(1);
      }
    });
}
```

## File: src/cli/commands/viz.ts

### src.cli.commands.viz.registerVizCommand (lines 7-98)
```typescript
function registerVizCommand(program: Command) {
  program
    .command("viz [rootDir]")
    .description("Generate a high-level architectural diagram")
    .option("--output <path>", "Output file path (default: ARCHITECTURE.md or .html)")
    .option("--html", "Generate a standalone HTML visualization")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      const dbPath = path.join(rootDir, ".context-engine/graph.db");
      const isHtml = options.html;
      const defaultExt = isHtml ? "html" : "md";
      const outputPath = path.join(rootDir, options.output || `ARCHITECTURE.${defaultExt}`);

      if (!(await fs.access(dbPath).then(() => true).catch(() => false))) {
        console.error(chalk.red("Error: Graph database not found. Run 'index' first."));
        process.exit(1);
      }

      const db = new Database(dbPath);
      console.error(chalk.cyan("Generating architectural visualization..."));

      const files = db.prepare("SELECT DISTINCT file_path FROM chunks").all() as { file_path: string }[];
      
      const fileEdges = db.prepare(`
        SELECT DISTINCT 
          c1.file_path as from_file, 
          c2.file_path as to_file
        FROM edges e
        JOIN chunks c1 ON e.from_chunk_id = c1.id
        JOIN chunks c2 ON e.to_chunk_id = c2.id
        WHERE c1.file_path != c2.file_path
      `).all() as { from_file: string; to_file: string }[];

      let mermaidText = "graph LR\n";
      mermaidText += "    classDef default fill:#f9f9f9,stroke:#333,stroke-width:1px,color:#333,font-size:12px;\n";
      mermaidText += "    classDef source fill:#e1f5fe,stroke:#01579b,stroke-width:2px,color:#01579b,font-weight:bold;\n";
      mermaidText += "    classDef component fill:#fff3e0,stroke:#e65100,stroke-width:2px,color:#e65100;\n\n";

      const fileIdMap = new Map<string, string>();
      files.forEach((f, i) => {
        const id = `file_${i}`;
        fileIdMap.set(f.file_path, id);
        let style = ":::source";
        if (f.file_path.includes("component") || f.file_path.includes("ui")) style = ":::component";
        mermaidText += `    ${id}["${f.file_path}"]${style}\n`;
      });

      fileEdges.forEach(edge => {
        const fromId = fileIdMap.get(edge.from_file);
        const toId = fileIdMap.get(edge.to_file);
        if (fromId && toId) {
          mermaidText += `    ${fromId} --> ${toId}\n`;
        }
      });

      let finalOutput = "";
      if (isHtml) {
        finalOutput = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Codebase Architecture - ${path.basename(rootDir)}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f8f9fa; margin: 0; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        h1 { color: #2d3436; text-align: center; margin-bottom: 40px; }
        .mermaid { display: flex; justify-content: center; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Project Architecture</h1>
        <pre class="mermaid">
${mermaidText}
        </pre>
    </div>
    <script type="module">
        import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
        mermaid.initialize({ startOnLoad: true, theme: 'neutral' });
    </script>
</body>
</html>`;
      } else {
        finalOutput = `# Project Architecture\n\n\`\`\`mermaid\n${mermaidText}\`\`\``;
      }

      await fs.writeFile(outputPath, finalOutput, "utf-8");
      console.error(chalk.green(`✓ Visualization generated to ${outputPath}`));
    });
}
```

### src.cli.commands.viz.GroupDef (lines 11-16)
```typescript
interface GroupDef {
  label: string;
  color: string;
  bg: string;
  border: string;
}
```

### src.cli.commands.viz.getGroup (lines 18-46)
```typescript
function getGroup(filePath: string): GroupDef {
  const p = filePath.toLowerCase();

  if (p.includes("vscode") || p.includes("extension"))
    return { label: "VSCode Extension", color: "#1d4ed8", bg: "rgba(29,78,216,0.06)", border: "rgba(29,78,216,0.28)" };
  if (p.includes("scratch/") || p.includes("scripts/") || p.includes("/test") || p.includes("/eval"))
    return { label: "Scratch / Scripts", color: "#9a3412", bg: "rgba(154,52,18,0.06)", border: "rgba(154,52,18,0.25)" };
  if (p.includes("/cli/"))
    return { label: "CLI", color: "#7c3aed", bg: "rgba(124,58,237,0.06)", border: "rgba(124,58,237,0.28)" };
  if (p.includes("/parser/") || p.includes("/chunker") || p.includes("/languages/"))
    return { label: "Parser", color: "#0369a1", bg: "rgba(3,105,161,0.06)", border: "rgba(3,105,161,0.28)" };
  if (p.includes("/graph/"))
    return { label: "Graph", color: "#0f766e", bg: "rgba(15,118,110,0.06)", border: "rgba(15,118,110,0.28)" };
  if (p.includes("/retrieval/"))
    return { label: "Retrieval", color: "#b45309", bg: "rgba(180,83,9,0.06)", border: "rgba(180,83,9,0.28)" };
  if (p.includes("/embedding") || p.includes("/hnsw") || p.includes("gemini") || p.includes("openai"))
    return { label: "Embeddings", color: "#be185d", bg: "rgba(190,24,93,0.06)", border: "rgba(190,24,93,0.28)" };
  if (p.includes("/walker/") || p.includes("/detector"))
    return { label: "Walker", color: "#15803d", bg: "rgba(21,128,61,0.06)", border: "rgba(21,128,61,0.28)" };
  if (p.includes("component") || p.includes("/ui/") || p.includes("/views/"))
    return { label: "UI / Components", color: "#6d28d9", bg: "rgba(109,40,217,0.06)", border: "rgba(109,40,217,0.28)" };
  if (p.includes("/api/") || p.includes("/routes/") || p.includes("/handlers/"))
    return { label: "API / Routes", color: "#0891b2", bg: "rgba(8,145,178,0.06)", border: "rgba(8,145,178,0.28)" };
  if (p.includes("/db/") || p.includes("/store/") || p.includes("/repository"))
    return { label: "Data / Storage", color: "#065f46", bg: "rgba(6,95,70,0.06)", border: "rgba(6,95,70,0.28)" };

  // Default: utils / shared
  return { label: "Utils / Shared", color: "#525252", bg: "rgba(82,82,82,0.06)", border: "rgba(82,82,82,0.22)" };
}
```

### src.cli.commands.viz.generateHtml (lines 50-548)
```typescript
function generateHtml(
  projectName: string,
  files: string[],
  edges: { from: string; to: string }[]
): string {
  // Build grouped structure
  const groupMap = new Map<string, { def: GroupDef; files: string[] }>();
  for (const f of files) {
    const def = getGroup(f);
    if (!groupMap.has(def.label)) groupMap.set(def.label, { def, files: [] });
    groupMap.get(def.label)!.files.push(f);
  }

  // Build adjacency map (directed: from → [to])
  const adjMap: Record<string, string[]> = {};
  const radjMap: Record<string, string[]> = {};
  for (const f of files) { adjMap[f] = []; radjMap[f] = []; }
  for (const e of edges) {
    if (!adjMap[e.from]) adjMap[e.from] = [];
    if (!radjMap[e.to]) radjMap[e.to] = [];
    adjMap[e.from].push(e.to);
    radjMap[e.to].push(e.from);
  }

  const groupsJson = JSON.stringify(
    Array.from(groupMap.entries()).map(([label, { def, files }]) => ({
      label,
      ...def,
      files,
    }))
  );

  const adjJson = JSON.stringify(adjMap);
  const radjJson = JSON.stringify(radjMap);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${projectName} — Architecture</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg-primary: #0d0d0f;
      --bg-secondary: #141416;
      --text-primary: #e2e2e5;
      --text-secondary: #555;
      --border-color: rgba(255,255,255,0.07);
      --border-light: rgba(255,255,255,0.08);
      --hover-bg: rgba(255,255,255,0.08);
      --chip-bg: rgba(255,255,255,0.04);
      --placeholder: #444;
      --empty-hint: #333;
    }

    body.light {
      --bg-primary: #f5f5f5;
      --bg-secondary: #ffffff;
      --text-primary: #1a1a1a;
      --text-secondary: #888;
      --border-color: rgba(0,0,0,0.1);
      --border-light: rgba(0,0,0,0.08);
      --hover-bg: rgba(0,0,0,0.04);
      --chip-bg: rgba(0,0,0,0.04);
      --placeholder: #aaa;
      --empty-hint: #ccc;
    }

    body {
      font-family: "SF Mono", "Fira Code", "Cascadia Code", ui-monospace, monospace;
      background: var(--bg-primary);
      color: var(--text-primary);
      min-height: 100vh;
      padding: 28px 20px 40px;
      transition: background-color 0.3s, color 0.3s;
    }

    /* ── Header ── */
    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 16px;
    }
    .header-left { display: flex; align-items: baseline; gap: 10px; }
    .title {
      font-size: 15px;
      font-weight: 600;
      color: var(--text-primary);
      letter-spacing: -0.01em;
    }
    .subtitle {
      font-size: 11px;
      color: var(--text-secondary);
      letter-spacing: 0.03em;
    }
    .stats { font-size: 11px; color: var(--text-secondary); }
    .stats span { color: var(--text-primary); opacity: 0.7; }

    /* ── Reset button ── */
    .reset-btn, .theme-toggle {
      font-family: inherit;
      font-size: 11px;
      background: var(--chip-bg);
      border: 1px solid var(--border-light);
      border-radius: 5px;
      padding: 5px 12px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s;
      letter-spacing: 0.03em;
    }
    .reset-btn:hover, .theme-toggle:hover { background: var(--hover-bg); color: var(--text-primary); }

    /* ── Legend ── */
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 10px;
      color: var(--text-secondary);
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .legend-dot {
      width: 8px; height: 8px;
      border-radius: 2px;
      border: 1px solid;
      flex-shrink: 0;
    }

    /* ── Canvas ── */
    .arch-canvas { position: relative; width: 100%; }

    /* ── Group cards ── */
    .group-card {
      position: absolute;
      border-radius: 8px;
      border: 1px solid;
      padding: 9px 10px 10px;
      transition: opacity 0.2s;
      backdrop-filter: blur(0px);
    }
    .group-card.all-dimmed { opacity: 0.12; }

    .group-title {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 7px;
      padding-bottom: 5px;
      border-bottom: 1px solid currentColor;
      opacity: 0.5;
    }

    /* ── File pills ── */
    .node-pill {
      font-size: 10px;
      padding: 3px 7px;
      border-radius: 3px;
      margin: 2px 2px;
      display: inline-block;
      cursor: pointer;
      transition: all 0.15s;
      border: 1px solid transparent;
      line-height: 1.5;
      white-space: nowrap;
      opacity: 0.75;
      letter-spacing: 0.01em;
    }
    .node-pill:hover { opacity: 1; transform: translateY(-1px); }
    .node-pill.selected {
      opacity: 1;
      border-color: #4f8ef7 !important;
      box-shadow: 0 0 0 2px rgba(79,142,247,0.2);
    }
    .node-pill.dimmed { opacity: 0.08; pointer-events: none; }
    .node-pill.connected { opacity: 1; }

    /* ── SVG edges ── */
    svg.edge-layer {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      overflow: visible;
    }

    /* ── Info panel ── */
    .info-panel {
      background: var(--bg-secondary);
      border: 1px solid var(--border-light);
      border-radius: 8px;
      padding: 14px 16px;
      margin-top: 14px;
      font-size: 11px;
      min-height: 72px;
      transition: background-color 0.3s, border-color 0.3s;
    }
    .info-file {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 10px;
      word-break: break-all;
      letter-spacing: -0.01em;
    }
    .deps-row { display: flex; gap: 20px; flex-wrap: wrap; }
    .dep-col { flex: 1; min-width: 140px; }
    .dep-label {
      color: var(--text-secondary);
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      margin-bottom: 6px;
    }
    .dep-chip {
      background: var(--chip-bg);
      border: 1px solid var(--border-light);
      border-radius: 3px;
      padding: 2px 7px;
      font-size: 10px;
      display: inline-block;
      margin: 2px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.15s;
    }
    .dep-chip:hover { color: #4f8ef7; border-color: rgba(79,142,247,0.4); background: rgba(79,142,247,0.06); }
    .empty-hint { color: var(--empty-hint); font-style: italic; font-size: 10px; }
    .placeholder { color: var(--placeholder); font-size: 11px; }

    /* ── Edge legend ── */
    .edge-legend {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      margin-top: 10px;
    }
    .edge-legend-item { display: flex; align-items: center; gap: 5px; font-size: 10px; color: var(--text-secondary); letter-spacing: 0.03em; }
    .edge-legend-line { width: 20px; height: 1.5px; border-radius: 1px; }
  </style>
</head>
<body>

<div class="header">
  <div class="header-left">
    <span class="title">${projectName}</span>
    <span class="subtitle">architecture</span>
  </div>
  <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
    <span class="stats"><span>${files.length}</span> files &nbsp;·&nbsp; <span>${edges.length}</span> edges</span>
    <button class="theme-toggle" id="themeToggle">🌙 dark</button>
    <button class="reset-btn" id="resetBtn">↺ reset</button>
  </div>
</div>

<div class="legend" id="legend"></div>

<div class="arch-canvas" id="canvas">
  <svg class="edge-layer" id="edgeSvg">
    <defs>
      <marker id="ah-import" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#4f8ef7" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
      <marker id="ah-usedby" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1.5L6.5 4L1 6.5" fill="none" stroke="#34d399" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      </marker>
    </defs>
  </svg>
</div>

<div class="info-panel" id="infoPanel">
  <div class="placeholder">select a file to inspect its connections</div>
</div>

<div class="edge-legend">
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#4f8ef7"></div>imports (outgoing)
  </div>
  <div class="edge-legend-item">
    <div class="edge-legend-line" style="background:#34d399"></div>used by (incoming)
  </div>
</div>

<script>
const GROUPS = ${groupsJson};
const ADJ   = ${adjJson};
const RADJ  = ${radjJson};

function shortName(f) {
  return f.split('/').pop().replace(/\\.ts$/, '');
}

const canvas   = document.getElementById('canvas');
const edgeSvg  = document.getElementById('edgeSvg');
const infoPanel = document.getElementById('infoPanel');
const legendEl = document.getElementById('legend');

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
let isDark = true;

function setTheme(dark) {
  if (dark) {
    document.body.classList.remove('light');
    themeToggle.textContent = '🌙 dark';
  } else {
    document.body.classList.add('light');
    themeToggle.textContent = '☀️ light';
  }
  isDark = dark;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
  setTheme(!isDark);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  setTheme(false);
} else if (savedTheme === 'dark') {
  setTheme(true);
}

// Legend
GROUPS.forEach(g => {
  const item = document.createElement('div');
  item.className = 'legend-item';
  item.innerHTML = \`<div class="legend-dot" style="background:\${g.bg};border-color:\${g.border};"></div><span>\${g.label}</span>\`;
  legendEl.appendChild(item);
});

let selectedFile = null;
let edgeEls = [];

function layout() {
  const W = canvas.offsetWidth;
  const COL = W < 500 ? 1 : W < 800 ? 2 : 3;
  const GUTTER = 12;
  const colW = Math.floor((W - GUTTER * (COL + 1)) / COL);
  const colHeights = Array(COL).fill(GUTTER);

  canvas.querySelectorAll('.group-card').forEach(e => e.remove());

  GROUPS.forEach((g, gi) => {
    const col = gi % COL;
    const x = GUTTER + col * (colW + GUTTER);
    const y = colHeights[col];

    const card = document.createElement('div');
    card.className = 'group-card';
    card.dataset.gid = g.label;
    card.style.cssText = \`left:\${x}px;top:\${y}px;width:\${colW}px;background:\${g.bg};border-color:\${g.border};color:\${g.color};\`;

    const title = document.createElement('div');
    title.className = 'group-title';
    title.textContent = g.label;
    card.appendChild(title);

    const pillsDiv = document.createElement('div');
    (g.files || []).forEach(f => {
      const pill = document.createElement('span');
      pill.className = 'node-pill';
      pill.dataset.file = f;
      pill.textContent = shortName(f);
      pill.title = f;
      pill.style.cssText = \`background:\${g.bg};color:\${g.color};border-color:\${g.border};\`;
      pill.addEventListener('click', () => selectFile(f));
      pillsDiv.appendChild(pill);
    });
    card.appendChild(pillsDiv);
    canvas.appendChild(card);

    const rows = Math.ceil((g.files || []).length / Math.max(1, Math.floor(colW / 85)));
    colHeights[col] += 32 + rows * 26 + 16 + GUTTER;
  });

  const totalH = Math.max(...colHeights) + 20;
  canvas.style.height = totalH + 'px';
  edgeSvg.setAttribute('viewBox', \`0 0 \${W} \${totalH}\`);
}

function getCenter(el) {
  const r  = el.getBoundingClientRect();
  const cr = canvas.getBoundingClientRect();
  return { x: r.left - cr.left + r.width / 2, y: r.top - cr.top + r.height / 2 };
}

function drawEdge(from, to, color, markerId) {
  const dx = to.x - from.x;
  const mx = from.x + dx * 0.5;
  const d = \`M\${from.x},\${from.y} C\${mx},\${from.y} \${mx},\${to.y} \${to.x},\${to.y}\`;
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', color);
  path.setAttribute('stroke-width', '1.2');
  path.setAttribute('opacity', '0.65');
  path.setAttribute('marker-end', \`url(#\${markerId})\`);
  edgeSvg.appendChild(path);
  edgeEls.push(path);
}

function selectFile(f) {
  if (selectedFile === f) { resetAll(); return; }
  selectedFile = f;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];

  const imports = ADJ[f]  || [];
  const usedBy  = RADJ[f] || [];
  const connected = new Set([f, ...imports, ...usedBy]);

  canvas.querySelectorAll('.node-pill').forEach(p => {
    p.classList.remove('selected', 'dimmed', 'connected');
    const pf = p.dataset.file;
    if (pf === f)              p.classList.add('selected');
    else if (connected.has(pf)) p.classList.add('connected');
    else                        p.classList.add('dimmed');
  });

  canvas.querySelectorAll('.group-card').forEach(card => {
    const g = GROUPS.find(x => x.label === card.dataset.gid);
    const hasConn = g && (g.files || []).some(gf => connected.has(gf));
    card.classList.toggle('all-dimmed', !hasConn);
  });

  requestAnimationFrame(() => {
    const srcEl = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(f)}"]\`);
    if (!srcEl) return;
    const srcC = getCenter(srcEl);
    imports.forEach(target => {
      const tEl = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(target)}"]\`);
      if (tEl) drawEdge(srcC, getCenter(tEl), '#4f8ef7', 'ah-import');
    });
    usedBy.forEach(src => {
      const sEl = canvas.querySelector(\`.node-pill[data-file="\${CSS.escape(src)}"]\`);
      if (sEl) drawEdge(getCenter(sEl), srcC, '#34d399', 'ah-usedby');
    });
  });

  infoPanel.innerHTML = \`
    <div class="info-file">\${f}</div>
    <div class="deps-row">
      <div class="dep-col">
        <div class="dep-label">imports (\${imports.length})</div>
        \${imports.length
          ? imports.map(t => \`<span class="dep-chip" title="\${t}" onclick="selectFile('\${t.replace(/'/g, "\\\\'")}')">→ \${shortName(t)}</span>\`).join('')
          : '<span class="empty-hint">no outgoing imports</span>'}
      </div>
      <div class="dep-col">
        <div class="dep-label">used by (\${usedBy.length})</div>
        \${usedBy.length
          ? usedBy.map(t => \`<span class="dep-chip" title="\${t}" onclick="selectFile('\${t.replace(/'/g, "\\\\'")}')">← \${shortName(t)}</span>\`).join('')
          : '<span class="empty-hint">not imported anywhere</span>'}
      </div>
    </div>\`;
}

function resetAll() {
  selectedFile = null;
  edgeEls.forEach(e => e.remove());
  edgeEls = [];
  canvas.querySelectorAll('.node-pill').forEach(p => p.classList.remove('selected', 'dimmed', 'connected'));
  canvas.querySelectorAll('.group-card').forEach(c => c.classList.remove('all-dimmed'));
  infoPanel.innerHTML = '<div class="placeholder">select a file to inspect its connections</div>';
}

window.selectFile = selectFile;
document.getElementById('resetBtn').addEventListener('click', resetAll);

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { resetAll(); layout(); }, 150);
});

layout();
</script>
</body>
</html>`;
}
```

## File: src/cli/commands/watch.ts

### src.cli.commands.watch.registerWatchCommand (lines 10-46)
```typescript
function registerWatchCommand(program: Command) {
  program
    .command("watch [rootDir]")
    .description("Watch the project and re-index on changes")
    .option("--with-embeddings", "Update embeddings on file changes")
    .option("--regen-threshold <n>", "Changed files to trigger regen", "5")
    .action(async (rootDirArg, options) => {
      const rootDir = path.resolve(rootDirArg || ".");
      console.error(chalk.cyan(`Watching ${rootDir} for changes...`));

      const watcher = chokidar.watch(rootDir, {
        ignored: /node_modules|\.git|\.next|dist|build|out/,
        persistent: true,
        ignoreInitial: true,
      });

      let changedCount = 0;
      const threshold = parseInt(options.regenThreshold);

      watcher.on("change", async (filePath) => {
        const relativePath = path.relative(rootDir, filePath);
        console.error(chalk.dim(`File changed: ${relativePath}`));
        
        // Quick re-index logic
        // For simplicity in this CLI stub, we just log it.
        // In a real implementation we'd call the index logic for this single file.
        changedCount++;
        
        if (changedCount >= threshold) {
          console.error(chalk.yellow(`Threshold reached (${threshold} files). Recommendation: Run 'generate' command.`));
          changedCount = 0;
        }
      });

      watcher.on("error", (error) => console.error(chalk.red(`Watcher error: ${error}`)));
    });
}
```

## File: src/cli/index.ts

### src.cli.index.pkg (lines 11-11)
```typescript
const pkg = JSON.parse(await fs.readFile(new URL("../../package.json", import.meta.url), "utf-8"));
```

### src.cli.index.program (lines 13-13)
```typescript
const program = new Command();
```

## File: src/embeddings/geminiClient.ts

### src.embeddings.geminiClient.embedder (lines 4-4)
```typescript
let embedder: any = null;
```

### src.embeddings.geminiClient.genAI (lines 5-5)
```typescript
let genAI: GoogleGenerativeAI | null = null;
```

### src.embeddings.geminiClient.model (lines 6-6)
```typescript
let model: GenerativeModel | null = null;
```

### src.embeddings.geminiClient.getEmbedder (lines 6-12)
```typescript
async function getEmbedder() {
  if (!embedder) {
    console.error('Loading local embedding model (all-MiniLM-L6-v2)...');
    embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  }
  return embedder;
}
```

### src.embeddings.geminiClient.getClient (lines 8-15)
```typescript
function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!genAI || !model) {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });
  }
  return { genAI, model };
}
```

### src.embeddings.geminiClient.retryWithBackoff (lines 18-29)
```typescript
async function retryWithBackoff<T>(fn: () => Promise<T>, retries = 3, delay = 2000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    if (retries > 0 && (error.status === 429 || error.status >= 500)) {
      console.warn(`Gemini API error ${error.status}. Retrying in ${delay / 1000}s...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryWithBackoff(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}
```

### src.embeddings.geminiClient.requestTimestamps (lines 32-32)
```typescript
let requestTimestamps: number[] = [];
```

### src.embeddings.geminiClient.rateLimit (lines 34-49)
```typescript
async function rateLimit() {
  const now = Date.now();
  requestTimestamps = requestTimestamps.filter(t => now - t < 60000);

  if (requestTimestamps.length >= 100) {
    const oldest = requestTimestamps[0]!;
    const waitTime = 60000 - (now - oldest);
    if (waitTime > 0) {
      console.log(`Rate limit reached. Sleeping for ${Math.ceil(waitTime / 1000)}s...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    return rateLimit();
  }

  requestTimestamps.push(Date.now());
}
```

### src.embeddings.geminiClient.normalize (lines 51-55)
```typescript
function normalize(vector: number[]): number[] {
  const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (norm === 0) return vector;
  return vector.map(val => val / norm);
}
```

### src.embeddings.geminiClient.embedChunks (lines 57-89)
```typescript
async function embedChunks(chunks: Chunk[]): Promise<EmbeddedChunk[]> {
  const { model } = getClient();
  const results: EmbeddedChunk[] = [];
  const batchSize = 100;

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    await rateLimit();

    try {
      const response = await retryWithBackoff(() => model.batchEmbedContents({
        requests: batch.map(chunk => ({
          content: { role: "user", parts: [{ text: chunk.rawText }] },
          taskType: "RETRIEVAL_DOCUMENT" as any,
          title: chunk.fqn,
        })),
      }));

      if (response.embeddings) {
        response.embeddings.forEach((emb, index) => {
          results.push({
            chunkId: batch[index]!.id,
            vector: normalize(emb.values),
          });
        });
      }
    } catch (error) {
      console.error("Embedding batch failed comprehensively:", error);
    }
  }

  return results;
}
```

### src.embeddings.geminiClient.EmbeddedChunk (lines 91-94)
```typescript
interface EmbeddedChunk {
  chunkId: string;
  vector: number[];
}
```

### src.embeddings.geminiClient.embedQuery (lines 96-106)
```typescript
async function embedQuery(query: string): Promise<number[]> {
  const { model } = getClient();
  await rateLimit();

  const response = await retryWithBackoff(() => model.embedContent({
    content: { role: "user", parts: [{ text: query }] },
    taskType: "RETRIEVAL_QUERY" as any,
  }));

  return normalize(response.embedding.values);
}
```

## File: src/embeddings/hnswIndex.ts

### src.embeddings.hnswIndex.DIMENSION (lines 6-6)
```typescript
const DIMENSION = 3072;
```

### src.embeddings.hnswIndex.VectorMeta (lines 8-12)
```typescript
interface VectorMeta {
  labels: Record<number, string>; // label -> chunkId
  chunkIdToLabel: Record<string, number>; // chunkId -> label
  nextLabel: number;
}
```

### src.embeddings.hnswIndex.VectorStore (lines 14-106)
```typescript
Class: VectorStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.embeddings.hnswIndex.VectorStore.index (lines 15-15)
```typescript
private index: hnswlib.HierarchicalNSW
```

### src.embeddings.hnswIndex.VectorStore.meta (lines 16-16)
```typescript
private meta: VectorMeta
```

### src.embeddings.hnswIndex.VectorStore.indexPath (lines 17-17)
```typescript
private indexPath: string
```

### src.embeddings.hnswIndex.VectorStore.metaPath (lines 18-18)
```typescript
private metaPath: string
```

### src.embeddings.hnswIndex.VectorStore.constructor (lines 20-30)
```typescript
constructor(maxElements: number = 1000000, rootDir: string = ".") {
    this.indexPath = path.join(rootDir, ".context-engine/vectors.bin");
    this.metaPath = path.join(rootDir, ".context-engine/vectors_meta.json");
    
    this.index = new hnswlib.HierarchicalNSW("ip", DIMENSION);
    this.meta = {
      labels: {},
      chunkIdToLabel: {},
      nextLabel: 0,
    };
  }
```

### src.embeddings.hnswIndex.VectorStore.init (lines 35-48)
```typescript
public async init() {
    try {
      if (await this.exists(this.indexPath)) {
        await this.index.readIndex(this.indexPath);
        const metaContent = await fs.readFile(this.metaPath, "utf-8");
        this.meta = JSON.parse(metaContent);
      } else {
        this.index.initIndex(1000000);
      }
    } catch (error) {
      console.warn("Failed to load existing index, initializing new one.", error);
      this.index.initIndex(1000000);
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.exists (lines 50-57)
```typescript
private async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.addChunks (lines 62-75)
```typescript
public async addChunks(embeddedChunks: EmbeddedChunk[]) {
    for (const ec of embeddedChunks) {
      if (this.meta.chunkIdToLabel[ec.chunkId] !== undefined) {
        const oldLabel = this.meta.chunkIdToLabel[ec.chunkId]!;
        this.index.markDelete(oldLabel);
      }

      const label = this.meta.nextLabel++;
      this.index.addPoint(ec.vector, label);
      
      this.meta.labels[label] = ec.chunkId;
      this.meta.chunkIdToLabel[ec.chunkId] = label;
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.removeChunks (lines 77-86)
```typescript
public removeChunks(chunkIds: string[]) {
    for (const id of chunkIds) {
      const label = this.meta.chunkIdToLabel[id];
      if (label !== undefined) {
        this.index.markDelete(label);
        delete this.meta.labels[label];
        delete this.meta.chunkIdToLabel[id];
      }
    }
  }
```

### src.embeddings.hnswIndex.VectorStore.save (lines 88-94)
```typescript
public async save() {
    const dir = path.dirname(this.indexPath);
    await fs.mkdir(dir, { recursive: true });
    
    await this.index.writeIndex(this.indexPath);
    await fs.writeFile(this.metaPath, JSON.stringify(this.meta, null, 2), "utf-8");
  }
```

### src.embeddings.hnswIndex.VectorStore.search (lines 96-105)
```typescript
public search(queryVector: number[], k: number = 10) {
    if (this.meta.nextLabel === 0) {
      return [];
    }
    const results = this.index.searchKnn(queryVector, k);
    return results.neighbors.map((label, i) => ({
      chunkId: this.meta.labels[label],
      score: results.distances[i],
    }));
  }
```

## File: src/generator/fileGenerator.ts

### src.generator.fileGenerator.generateFullContext (lines 9-52)
```typescript
async function generateFullContext(dbPath: string, outputPath: string, budget: number, mode: "full" | "compact" | "auto") {
  const db = new Database(dbPath);
  const chunks = db.prepare("SELECT * FROM chunks ORDER BY file_path, start_line").all() as any[];

  // For token counting we still need the content in memory for now, 
  // but we write it out efficiently.
  let contentBuffer = "# Project Context\n\n";
  const filesMap = new Map<string, any[]>();
  for (const c of chunks) {
    if (!filesMap.has(c.file_path)) filesMap.set(c.file_path, []);
    filesMap.get(c.file_path)!.push(c);
  }

  const stream = fs.createWriteStream(outputPath);
  stream.write("# Project Context\n\n");

  for (const [filePath, fileChunks] of Array.from(filesMap.entries())) {
    let fileHeader = `## File: ${filePath}\n\n`;
    stream.write(fileHeader);
    contentBuffer += fileHeader;

    for (const c of fileChunks) {
      if (mode === "compact" && c.chunk_type !== "class_container" && c.chunk_level !== "top_level") continue;
      
      let chunkContent = `### ${c.fqn} (lines ${c.start_line}-${c.end_line})\n`;
      chunkContent += "```" + c.language + "\n";
      chunkContent += c.raw_text + "\n";
      chunkContent += "```\n\n";
      
      stream.write(chunkContent);
      contentBuffer += chunkContent;
    }
  }

  stream.end();

  const tokens = countTokens(contentBuffer);
  if (mode === "auto" && tokens > budget) {
    // If auto mode and over budget, re-run in compact mode
    return generateFullContext(dbPath, outputPath, budget, "compact");
  }

  return { tokens, mode: mode === "auto" ? "full" : mode };
}
```

## File: src/git/gitContext.ts

### src.git.gitContext.getRecentChanges (lines 6-14)
```typescript
function getRecentChanges(limit: number = 20): string[] {
  try {
    const output = execSync(`git log -n ${limit} --name-only --pretty=format:`, { encoding: "utf-8" });
    const files = output.split("\n").map(f => f.trim()).filter(Boolean);
    return Array.from(new Set(files));
  } catch (error) {
    return [];
  }
}
```

## File: src/graph/edgeResolver.ts

### src.graph.edgeResolver.EdgeResolver (lines 4-70)
```typescript
Class: EdgeResolver
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.edgeResolver.EdgeResolver.constructor (lines 5-5)
```typescript
constructor(private symbolTable: SymbolTable) {}
```

### src.graph.edgeResolver.EdgeResolver.resolveEdges (lines 10-43)
```typescript
public resolveEdges(unresolvedRefs: UnresolvedRef[], allChunks: Chunk[]): Edge[] {
    const edges: Edge[] = [];
    
    // Group chunks by file for faster per-file lookup
    const chunksByFile = new Map<string, Chunk[]>();
    for (const chunk of allChunks) {
      if (!chunksByFile.has(chunk.filePath)) chunksByFile.set(chunk.filePath, []);
      chunksByFile.get(chunk.filePath)!.push(chunk);
    }

    // Prepare a mapping of short names to list of chunk IDs globally
    const globalShortNameMap = new Map<string, string[]>();
    for (const [fqn, meta] of this.symbolTable.globalTable) {
      const shortName = fqn.split(".").pop()!;
      if (!globalShortNameMap.has(shortName)) globalShortNameMap.set(shortName, []);
      globalShortNameMap.get(shortName)!.push(meta.chunkId);
    }

    for (const ref of unresolvedRefs) {
      const fromChunk = allChunks.find(c => c.id === ref.fromChunkId);
      if (!fromChunk) continue;

      const targetId = this.resolveRef(ref, fromChunk, globalShortNameMap);
      if (targetId) {
        edges.push({
          fromChunkId: ref.fromChunkId,
          toChunkId: targetId,
          edgeType: "calls", // Default for now
        });
      }
    }

    return edges;
  }
```

### src.graph.edgeResolver.EdgeResolver.resolveRef (lines 45-69)
```typescript
private resolveRef(ref: UnresolvedRef, fromChunk: Chunk, globalShortNameMap: Map<string, string[]>): string | null {
    const raw = ref.rawReference;

    // 1. Imports (Placeholder: for now we skip complex import resolution)
    
    // 2. Per-file symbol table (internal short name match)
    const fileMap = this.symbolTable.perFileTable.get(fromChunk.filePath);
    if (fileMap && fileMap.has(raw)) {
      return fileMap.get(raw)!;
    }

    // 3. Global symbol table (direct FQN match)
    const globalMeta = this.symbolTable.globalTable.get(raw);
    if (globalMeta) {
      return globalMeta.chunkId;
    }

    // 4. Globally unique short name match
    const matches = globalShortNameMap.get(raw);
    if (matches && matches.length === 1) {
      return matches[0]!;
    }

    return null;
  }
```

## File: src/graph/graphStore.ts

### src.graph.graphStore.GraphStore (lines 6-135)
```typescript
Class: GraphStore
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.graphStore.GraphStore.db (lines 7-7)
```typescript
private db: Database.Database
```

### src.graph.graphStore.GraphStore.constructor (lines 9-16)
```typescript
constructor(dbPath: string = ".context-engine/graph.db") {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    this.db = new Database(dbPath);
    this.init();
  }
```

### src.graph.graphStore.GraphStore.init (lines 18-55)
```typescript
private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS chunks (
        id TEXT PRIMARY KEY,
        fqn TEXT,
        short_name TEXT,
        chunk_type TEXT,
        chunk_level TEXT,
        parent_id TEXT,
        file_path TEXT,
        start_line INTEGER,
        end_line INTEGER,
        raw_text TEXT,
        docstring TEXT,
        exported INTEGER,
        language TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_chunks_file_path ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_parent_id ON chunks(parent_id);

      CREATE TABLE IF NOT EXISTS edges (
        from_chunk_id TEXT NOT NULL,
        to_chunk_id TEXT NOT NULL,
        edge_type TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS unresolved_refs (
        chunk_id TEXT NOT NULL,
        raw_reference TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_chunks_fqn ON chunks(fqn);
      CREATE INDEX IF NOT EXISTS idx_chunks_file ON chunks(file_path);
      CREATE INDEX IF NOT EXISTS idx_edges_from ON edges(from_chunk_id);
      CREATE INDEX IF NOT EXISTS idx_edges_to ON edges(to_chunk_id);
    `);
  }
```

### src.graph.graphStore.GraphStore.clear (lines 60-62)
```typescript
public clear() {
    this.db.exec("DELETE FROM chunks; DELETE FROM edges; DELETE FROM unresolved_refs;");
  }
```

### src.graph.graphStore.GraphStore.insertChunks (lines 67-94)
```typescript
public insertChunks(chunks: Chunk[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO chunks (id, fqn, short_name, chunk_type, chunk_level, parent_id, file_path, start_line, end_line, raw_text, docstring, exported, language)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Chunk[]) => {
      for (const item of items) {
        insert.run(
          item.id,
          item.fqn,
          item.shortName,
          item.chunkType,
          item.chunkLevel,
          item.parentId,
          item.filePath,
          item.startLine,
          item.endLine,
          item.rawText,
          item.docstring,
          item.exported ? 1 : 0,
          item.language
        );
      }
    });

    transaction(chunks);
  }
```

### src.graph.graphStore.GraphStore.insertEdges (lines 99-112)
```typescript
public insertEdges(edges: Edge[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO edges (from_chunk_id, to_chunk_id, edge_type)
      VALUES (?, ?, ?)
    `);

    const transaction = this.db.transaction((items: Edge[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.toChunkId, item.edgeType);
      }
    });

    transaction(edges);
  }
```

### src.graph.graphStore.GraphStore.insertUnresolvedRefs (lines 117-130)
```typescript
public insertUnresolvedRefs(refs: UnresolvedRef[]) {
    const insert = this.db.prepare(`
      INSERT OR IGNORE INTO unresolved_refs (chunk_id, raw_reference)
      VALUES (?, ?)
    `);

    const transaction = this.db.transaction((items: UnresolvedRef[]) => {
      for (const item of items) {
        insert.run(item.fromChunkId, item.rawReference);
      }
    });

    transaction(refs);
  }
```

### src.graph.graphStore.GraphStore.getDb (lines 132-134)
```typescript
public getDb(): Database.Database {
    return this.db;
  }
```

## File: src/graph/symbolTable.ts

### src.graph.symbolTable.SymbolMetadata (lines 3-6)
```typescript
interface SymbolMetadata {
  chunkId: string;
  filePath: string;
}
```

### src.graph.symbolTable.SymbolTable (lines 8-40)
```typescript
Class: SymbolTable
Inheritance: 
Docstring: N/A
Methods:

```

### src.graph.symbolTable.SymbolTable.globalTable (lines 10-10)
```typescript
public globalTable = new Map<string, SymbolMetadata>()
```

### src.graph.symbolTable.SymbolTable.perFileTable (lines 13-13)
```typescript
public perFileTable = new Map<string, Map<string, string>>()
```

### src.graph.symbolTable.SymbolTable.addChunk (lines 18-31)
```typescript
public addChunk(chunk: Chunk) {
    // Add to global table
    this.globalTable.set(chunk.fqn, {
      chunkId: chunk.id,
      filePath: chunk.filePath,
    });

    // Add to per-file table
    if (!this.perFileTable.has(chunk.filePath)) {
      this.perFileTable.set(chunk.filePath, new Map<string, string>());
    }
    const fileMap = this.perFileTable.get(chunk.filePath)!;
    fileMap.set(chunk.shortName, chunk.id);
  }
```

### src.graph.symbolTable.SymbolTable.clear (lines 36-39)
```typescript
public clear() {
    this.globalTable.clear();
    this.perFileTable.clear();
  }
```

## File: src/graph/traversal.ts

### src.graph.traversal.getDependencies (lines 7-47)
```typescript
function getDependencies(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      // Map DB fields to Chunk interface
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get outbound edges
      const dependencies = db.prepare(`
        SELECT to_chunk_id FROM edges 
        WHERE from_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { to_chunk_id: string }[];

      for (const dep of dependencies) {
        if (!visited.has(dep.to_chunk_id)) {
          queue.push({ id: dep.to_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.getDependents (lines 52-91)
```typescript
function getDependents(
  chunkId: string,
  depth: number,
  edgeTypes: EdgeType[],
  db: Database
): Chunk[] {
  const result: Chunk[] = [];
  const visited = new Set<string>();
  let queue: { id: string; currentDepth: number }[] = [{ id: chunkId, currentDepth: 0 }];

  const edgeTypesList = edgeTypes.map(t => `'${t}'`).join(",");

  while (queue.length > 0) {
    const { id, currentDepth } = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);

    // Get the chunk details
    const chunk = db.prepare("SELECT * FROM chunks WHERE id = ?").get(id) as any;
    if (chunk) {
      result.push(mapDbRowToChunk(chunk));
    }

    if (currentDepth < depth) {
      // Get inbound edges
      const dependents = db.prepare(`
        SELECT from_chunk_id FROM edges 
        WHERE to_chunk_id = ? AND edge_type IN (${edgeTypesList})
      `).all(id) as { from_chunk_id: string }[];

      for (const dep of dependents) {
        if (!visited.has(dep.from_chunk_id)) {
          queue.push({ id: dep.from_chunk_id, currentDepth: currentDepth + 1 });
        }
      }
    }
  }

  return result;
}
```

### src.graph.traversal.mapDbRowToChunk (lines 93-109)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/parser/chunker.ts

### src.parser.chunker.parsers (lines 11-11)
```typescript
const parsers: Record<string, Parser> = {};
```

### src.parser.chunker.getParser (lines 13-37)
```typescript
function getParser(language: string): Parser | null {
  if (parsers[language]) return parsers[language];

  const parser = new Parser();
  try {
    switch (language) {
      case "typescript":
        parser.setLanguage(TS.typescript as any);
        break;
      case "tsx":
        parser.setLanguage(TS.tsx as any);
        break;
      case "python":
        parser.setLanguage(Python as any);
        break;
      default:
        return null;
    }
    parsers[language] = parser;
    return parser;
  } catch (error) {
    console.error(`Failed to load grammar for ${language}:`, error);
    return null;
  }
}
```

### src.parser.chunker.generateId (lines 39-41)
```typescript
function generateId(filePath: string, fqn: string): string {
  return createHash("md5").update(`${filePath}:${fqn}`).digest("hex");
}
```

### src.parser.chunker.chunkFile (lines 43-126)
```typescript
async function chunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  const parser = getParser(file.language);
  if (!parser) return { chunks: [], refs: [] };

  const chunks: Chunk[] = [];
  const refs: UnresolvedRef[] = [];

  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const tree = parser.parse(content);
    const root = tree.rootNode;

    const langDef = file.language === "python" ? PythonDefinition : TypeScriptDefinition;
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);

    function processNode(node: Parser.SyntaxNode, parentId: string | null, parentFQN: string) {
      const type = node.type;
      let currentChunk: Chunk | null = null;

      const isContainer = langDef.containerTypes.includes(type);
      const isMember = langDef.memberTypes.includes(type) && parentId !== null;
      const isTopLevel = langDef.topLevelTypes.includes(type) && parentId === null;

      if (isContainer || isMember || isTopLevel) {
        const fqn = langDef.getFQN(node, parentFQN);
        const id = generateId(file.relativePath, fqn);
        const shortName = node.childForFieldName("name")?.text || "anonymous";
        const docstring = langDef.getDocstring(node);
        
        let chunkType: ChunkType = "function";
        if (isContainer) chunkType = "class_container";
        else if (isMember) chunkType = "method";
        else if (type.includes("interface")) chunkType = "interface";
        else if (type.includes("type")) chunkType = "type_definition";
        else if (type.includes("import")) chunkType = "import_block";

        const chunkLevel: ChunkLevel = isMember ? "member" : (isContainer ? "container" : "top_level");

        let rawText = node.text;
        if (isContainer) {
          const extendsClause = node.namedChildren.find(c => c.type === "extends_clause")?.text || "";
          const implementsClause = node.namedChildren.find(c => c.type === "implements_clause")?.text || "";
          const inheritance = [extendsClause, implementsClause].filter(Boolean).join(" ");
          
          const methodsSummary: string[] = [];
          for (const child of node.namedChildren) {
            if (langDef.memberTypes.includes(child.type)) {
              const methodName = child.childForFieldName("name")?.text || "anonymous";
              const methodDoc = langDef.getDocstring(child);
              methodsSummary.push(`- ${methodName}${methodDoc ? `: ${methodDoc}` : ""}`);
            }
          }
          rawText = `Class: ${shortName}\nInheritance: ${inheritance}\nDocstring: ${docstring || "N/A"}\nMethods:\n${methodsSummary.join("\n")}`;
        }

        currentChunk = {
          id, fqn, shortName, chunkType, chunkLevel, parentId,
          filePath: file.relativePath,
          startLine: node.startPosition.row + 1,
          endLine: node.endPosition.row + 1,
          rawText, docstring,
          exported: true, language: file.language,
        };

        chunks.push(currentChunk);

        const nodeRefs = langDef.getReferences(node);
        nodeRefs.forEach(ref => {
          refs.push({ fromChunkId: id, rawReference: ref });
        });
      }

      for (const child of node.namedChildren) {
        processNode(child, currentChunk ? currentChunk.id : parentId, currentChunk ? currentChunk.fqn : parentFQN);
      }
    }

    processNode(root, null, fileFQNPrefix);
  } catch (error) {
    console.error(`Warning: Failed to parse ${file.relativePath}. Skipping. Error: ${error}`);
  }

  return { chunks, refs };
}
```

### src.parser.chunker.genericChunkFile (lines 48-76)
```typescript
async function genericChunkFile(file: SourceFile): Promise<{ chunks: Chunk[]; refs: UnresolvedRef[] }> {
  try {
    const content = await readFile(file.absolutePath, "utf-8");
    const fileFQNPrefix = getFileFQNPrefix(file.relativePath);
    const id = generateId(file.relativePath, fileFQNPrefix);
    const lines = content.split("\n");

    const chunk: Chunk = {
      id,
      fqn: fileFQNPrefix,
      shortName: path.basename(file.relativePath),
      chunkType: "other",
      chunkLevel: "top_level",
      parentId: null,
      filePath: file.relativePath,
      startLine: 1,
      endLine: lines.length,
      rawText: content,
      docstring: null,
      exported: true,
      language: file.language,
    };

    return { chunks: [chunk], refs: [] };
  } catch (error) {
    console.error(`Warning: Failed to read ${file.relativePath}. Skipping. Error: ${error}`);
    return { chunks: [], refs: [] };
  }
}
```

## File: src/parser/languages/python.ts

### src.parser.languages.python.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.python.PythonDefinition (lines 11-53)
```typescript
const PythonDefinition: LanguageDefinition = {
  name: "python",
  containerTypes: ["class_definition"],
  memberTypes: ["function_definition"], // Inside class, it's a method
  topLevelTypes: [
    "function_definition",
    "import_from_statement",
    "import_statement",
    "expression_statement", // Could be global variables
  ],
  getFQN: (node, parentFQN) => {
    const nameNode = node.childForFieldName("name");
    const name = nameNode ? nameNode.text : "anonymous";
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    // Python docstrings are usually the first string expression in the body
    const body = node.childForFieldName("body");
    if (body) {
      const firstChild = body.child(0);
      if (firstChild && firstChild.type === "expression_statement") {
        const stringNode = firstChild.child(0);
        if (stringNode && stringNode.type === "string") {
          return stringNode.text;
        }
      }
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/languages/typescript.ts

### src.parser.languages.typescript.LanguageDefinition (lines 1-9)
```typescript
interface LanguageDefinition {
  name: string;
  containerTypes: string[];
  memberTypes: string[];
  topLevelTypes: string[];
  getFQN: (node: any, parentFQN: string | null) => string;
  getDocstring: (node: any) => string | null;
  getReferences: (node: any) => string[];
}
```

### src.parser.languages.typescript.TypeScriptDefinition (lines 11-65)
```typescript
const TypeScriptDefinition: LanguageDefinition = {
  name: "typescript",
  containerTypes: ["class_declaration"],
  memberTypes: ["method_definition", "public_field_definition"],
  topLevelTypes: [
    "function_declaration",
    "interface_declaration",
    "type_alias_declaration",
    "import_declaration",
    "lexical_declaration",
  ],
  getFQN: (node, parentFQN) => {
    let name = "anonymous";
    if (node.type === "lexical_declaration") {
      // Find the first variable name
      const declarator = node.namedChildren.find((c: any) => c.type === "variable_declarator");
      if (declarator) {
        name = declarator.childForFieldName("name")?.text || "anonymous";
      }
    } else {
      const nameNode = node.childForFieldName("name");
      if (nameNode) name = nameNode.text;
    }

    if (name === "anonymous") {
      name = `anonymous_${node.startPosition.row + 1}`;
    }
    
    return parentFQN ? `${parentFQN}.${name}` : name;
  },
  getDocstring: (node) => {
    let target = node;
    if (node.parent && node.parent.type === "export_statement") {
      target = node.parent;
    }
    let prev = target.previousNamedSibling;
    if (prev && prev.type === "comment") {
      return prev.text;
    }
    return null;
  },
  getReferences: (node) => {
    const refs = new Set<string>();
    function walk(n: any) {
      if (n.type === "identifier" || n.type === "type_identifier") {
        refs.add(n.text);
      }
      for (let i = 0; i < n.childCount; i++) {
        walk(n.child(i));
      }
    }
    walk(node);
    return Array.from(refs);
  },
};
```

## File: src/parser/symbolExtractor.ts

### src.parser.symbolExtractor.getFileFQNPrefix (lines 7-14)
```typescript
function getFileFQNPrefix(relativePath: string): string {
  const parts = relativePath.split(path.sep);
  const fileName = parts.pop() || "";
  const baseName = fileName.replace(/\.[^/.]+$/, ""); // Strip extension
  
  const fqnParts = [...parts, baseName].filter(Boolean);
  return fqnParts.join(".");
}
```

### src.parser.symbolExtractor.buildFQN (lines 19-21)
```typescript
function buildFQN(name: string, parentFQN: string): string {
  return `${parentFQN}.${name}`;
}
```

## File: src/retrieval/assembler.ts

### src.retrieval.assembler.expandGraph (lines 9-43)
```typescript
function expandGraph(
  candidates: Map<string, ScoredChunk>,
  budget: number,
  db: Database
): Map<string, ScoredChunk> {
  const edgeTypes = ["calls", "extends", "implements"] as any;
  
  for (let depth = 1; depth <= 3; depth++) {
    const currentTokens = Array.from(candidates.values()).reduce((sum, c) => sum + countTokens(c.chunk.rawText), 0);
    if (currentTokens > budget * 0.5) break;

    const proximity = depth === 1 ? 1.0 : (depth === 2 ? 0.6 : 0.3);
    const newNeighbors: Chunk[] = [];

    for (const scored of Array.from(candidates.values())) {
      newNeighbors.push(...getDependencies(scored.chunk.id, 1, edgeTypes, db));
      newNeighbors.push(...getDependents(scored.chunk.id, 1, edgeTypes, db));
    }

    for (const chunk of newNeighbors) {
      if (!candidates.has(chunk.id)) {
        candidates.set(chunk.id, {
          chunk,
          score: 0,
          vectorScore: 0,
          graphProximity: proximity,
          gitBoost: 0,
          alwaysInclude: false,
        });
      }
    }
  }

  return candidates;
}
```

### src.retrieval.assembler.assembleContext (lines 48-107)
```typescript
function assembleContext(
  sortedChunks: ScoredChunk[],
  budget: number,
  db: Database
): string {
  let currentTokens = 0;
  const included = new Map<string, Chunk>();

  // 1. Always include parents/containers first
  for (const sc of sortedChunks) {
    if (sc.alwaysInclude) {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 2. Include other chunks greedily
  for (const sc of sortedChunks) {
    if (included.has(sc.chunk.id)) continue;

    if (sc.chunk.chunkType === "class_container") {
      // If it's a container, we include it and its top 2 methods if they were found
      // For simplicity, we just include the container for now as requested
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    } else {
      const tokens = countTokens(sc.chunk.rawText);
      if (currentTokens + tokens <= budget) {
        included.set(sc.chunk.id, sc.chunk);
        currentTokens += tokens;
      }
    }
  }

  // 3. Format as Markdown
  const filesMap = new Map<string, Chunk[]>();
  for (const chunk of Array.from(included.values())) {
    if (!filesMap.has(chunk.filePath)) filesMap.set(chunk.filePath, []);
    filesMap.get(chunk.filePath)!.push(chunk);
  }

  let output = "";
  for (const [filePath, chunks] of Array.from(filesMap.entries())) {
    output += `## File: ${filePath}\n\n`;
    for (const chunk of chunks.sort((a, b) => a.startLine - b.startLine)) {
      output += `### ${chunk.fqn} (lines ${chunk.startLine}-${chunk.endLine})\n`;
      output += "```" + chunk.language + "\n";
      output += chunk.rawText + "\n";
      output += "```\n\n";
    }
  }

  return output;
}
```

## File: src/retrieval/queryEngine.ts

### src.retrieval.queryEngine.retrieveContext (lines 12-87)
```typescript
async function retrieveContext(
  query: string,
  options: QueryOptions,
  db: Database,
  rootDir: string = "."
): Promise<string> {
  // 1. Vector Search
  const queryVector = await embedQuery(query);
  const vectorStore = new VectorStore(10000, rootDir);
  await vectorStore.init();
  const searchResults = vectorStore.search(queryVector, options.topK);

  const candidates = new Map<string, ScoredChunk>();

  // Fetch metadata from SQLite
  for (const res of searchResults) {
    if (!res.chunkId) continue;
    const chunkRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(res.chunkId) as any;
    if (chunkRow) {
      const chunk = mapDbRowToChunk(chunkRow);
      candidates.set(chunk.id, {
        chunk,
        score: 0,
        vectorScore: 1 - res.score, // HNSW distances to similarity
        graphProximity: 0,
        gitBoost: 0,
        alwaysInclude: false,
      });

      // 7.3 Parent Context Injection
      if (chunk.parentId) {
        const parentRow = db.prepare("SELECT * FROM chunks WHERE id = ?").get(chunk.parentId) as any;
        if (parentRow) {
          const parent = mapDbRowToChunk(parentRow);
          candidates.set(parent.id, {
            chunk: parent,
            score: 0,
            vectorScore: 0,
            graphProximity: 0,
            gitBoost: 0,
            alwaysInclude: true,
          });
        }
      }
    }
  }

  // 7.4 Adaptive Graph Expansion
  expandGraph(candidates, options.tokenBudget, db);

  // 7.5 Git Priority Boost
  const recentFiles = new Set(getRecentChanges());
  for (const sc of Array.from(candidates.values())) {
    if (recentFiles.has(sc.chunk.filePath)) {
      sc.gitBoost = 0.5;
    }
    if (options.anchorFile && sc.chunk.filePath === options.anchorFile) {
      sc.gitBoost = 1.0;
    }
  }

  // 7.6 Scoring & Ranking
  const scoredList = Array.from(candidates.values()).map(sc => {
    sc.score = calculateFinalScore(sc, options.weights);
    return sc;
  });

  scoredList.sort((a, b) => {
    if (a.alwaysInclude && !b.alwaysInclude) return -1;
    if (!a.alwaysInclude && b.alwaysInclude) return 1;
    return b.score - a.score;
  });

  // 7.7 Token Budget Assembly
  return assembleContext(scoredList, options.tokenBudget, db);
}
```

### src.retrieval.queryEngine.mapDbRowToChunk (lines 89-105)
```typescript
function mapDbRowToChunk(row: any): Chunk {
  return {
    id: row.id,
    fqn: row.fqn,
    shortName: row.short_name,
    chunkType: row.chunk_type,
    chunkLevel: row.chunk_level,
    parentId: row.parent_id,
    filePath: row.file_path,
    startLine: row.start_line,
    endLine: row.end_line,
    rawText: row.raw_text,
    docstring: row.docstring,
    exported: !!row.exported,
    language: row.language,
  };
}
```

## File: src/retrieval/scorer.ts

### src.retrieval.scorer.calculateFinalScore (lines 6-15)
```typescript
function calculateFinalScore(
  chunk: ScoredChunk,
  weights: ScoringWeights
): number {
  return (
    (chunk.vectorScore * weights.vector) +
    (chunk.graphProximity * weights.graph) +
    (chunk.gitBoost * weights.git)
  );
}
```

## File: src/types.ts

### src.types.ChunkType (lines 1-7)
```typescript
type ChunkType =
  | "function"
  | "class_container"
  | "method"
  | "interface"
  | "type_definition"
  | "import_block";
```

### src.types.ChunkLevel (lines 9-9)
```typescript
type ChunkLevel = "top_level" | "container" | "member";
```

### src.types.EdgeType (lines 11-11)
```typescript
type EdgeType = "calls" | "imports" | "extends" | "implements";
```

### src.types.Chunk (lines 13-27)
```typescript
interface Chunk {
  id: string;                  // stable hash of filePath + symbolFQN
  fqn: string;                 // fully qualified name: module.ClassName.methodName
  shortName: string;
  chunkType: ChunkType;
  chunkLevel: ChunkLevel;
  parentId: string | null;     // null for top-level, container chunk ID for methods
  filePath: string;            // relative to project root
  startLine: number;
  endLine: number;
  rawText: string;
  docstring: string | null;
  exported: boolean;
  language: string;
}
```

### src.types.Edge (lines 29-33)
```typescript
interface Edge {
  fromChunkId: string;
  toChunkId: string;
  edgeType: EdgeType;
}
```

### src.types.UnresolvedRef (lines 35-38)
```typescript
interface UnresolvedRef {
  fromChunkId: string;
  rawReference: string;
}
```

### src.types.ScoredChunk (lines 40-47)
```typescript
interface ScoredChunk {
  chunk: Chunk;
  score: number;
  vectorScore: number;
  graphProximity: number;
  gitBoost: number;
  alwaysInclude: boolean;      // true for parent containers of retrieved members
}
```

### src.types.SourceFile (lines 49-54)
```typescript
interface SourceFile {
  absolutePath: string;
  relativePath: string;
  language: string;
  hash: string;
}
```

### src.types.Manifest (lines 56-58)
```typescript
interface Manifest {
  files: Record<string, string>; // relativePath -> hash
}
```

### src.types.ScoringWeights (lines 60-64)
```typescript
interface ScoringWeights {
  vector: number;
  graph: number;
  git: number;
}
```

### src.types.QueryOptions (lines 66-71)
```typescript
interface QueryOptions {
  tokenBudget: number;
  topK: number;
  anchorFile?: string;
  weights: ScoringWeights;
}
```

## File: src/utils/configLoader.ts

### src.utils.configLoader.AppConfig (lines 4-18)
```typescript
interface AppConfig {
  ignore?: string[];
  budget?: number;
  queryBudget?: number;
  topK?: number;
  scoringWeights?: {
    vector: number;
    graph: number;
    git: number;
  };
  adaptiveDepthThreshold?: number;
  outputFile?: string;
  embeddingModel?: string;
  apiKey?: string;
}
```

### src.utils.configLoader.DEFAULT_CONFIG (lines 20-32)
```typescript
const DEFAULT_CONFIG: AppConfig = {
  budget: 80000,
  queryBudget: 16000,
  topK: 20,
  scoringWeights: {
    vector: 0.6,
    graph: 0.25,
    git: 0.15,
  },
  adaptiveDepthThreshold: 0.5,
  outputFile: "CODEBASE.md",
  embeddingModel: "models/gemini-embedding-001",
};
```

### src.utils.configLoader.loadConfig (lines 34-44)
```typescript
async function loadConfig(rootDir: string): Promise<AppConfig> {
  const configPath = path.join(rootDir, ".context-engine.json");
  let userConfig: AppConfig = {};
  try {
    const content = await fs.readFile(configPath, "utf-8");
    userConfig = JSON.parse(content);
  } catch {
    // No config file found
  }
  return { ...DEFAULT_CONFIG, ...userConfig };
}
```

### src.utils.configLoader.saveApiKey (lines 46-61)
```typescript
async function saveApiKey(rootDir: string, apiKey: string) {
  const configPath = path.join(rootDir, ".context-engine.json");
  const dir = path.dirname(configPath);
  if (!(await fs.access(dir).then(() => true).catch(() => false))) {
    await fs.mkdir(dir, { recursive: true });
  }

  let config: AppConfig = {};
  try {
    const content = await fs.readFile(configPath, "utf-8");
    config = JSON.parse(content);
  } catch {}

  config.apiKey = apiKey;
  await fs.writeFile(configPath, JSON.stringify(config, null, 2), "utf-8");
}
```

## File: src/utils/hasher.ts

### src.utils.hasher.computeHash (lines 7-10)
```typescript
async function computeHash(filePath: string): Promise<string> {
  const content = await readFile(filePath);
  return createHash("md5").update(content).digest("hex");
}
```

## File: src/utils/tokenCounter.ts

### src.utils.tokenCounter.encoding (lines 3-3)
```typescript
const encoding = get_encoding("cl100k_base");
```

### src.utils.tokenCounter.countTokens (lines 8-10)
```typescript
function countTokens(text: string): number {
  return encoding.encode(text).length;
}
```

## File: src/walker/fileWalker.ts

### src.walker.fileWalker.DEFAULT_IGNORE (lines 9-40)
```typescript
const DEFAULT_IGNORE = [
  "**/.git/**",
  "**/node_modules/**",
  "**/.next/**",
  "**/.vercel/**",
  "**/.turbo/**",
  "**/dist/**",
  "**/build/**",
  "**/out/**",
  "**/coverage/**",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lock",
  "**/*.lock",
  "**/*.bin",
  "**/*.exe",
  "**/*.dll",
  "**/*.so",
  "**/*.dylib",
  "**/*.pyc",
  "**/*.png",
  "**/*.jpg",
  "**/*.jpeg",
  "**/*.gif",
  "**/*.svg",
  "**/*.ico",
  "**/*.woff",
  "**/*.woff2",
  "**/*.ttf",
  "**/*.eot",
];
```

### src.walker.fileWalker.MANIFEST_PATH (lines 42-42)
```typescript
const MANIFEST_PATH = ".context-engine/manifest.json";
```

### src.walker.fileWalker.loadManifest (lines 47-55)
```typescript
async function loadManifest(rootDir: string): Promise<Manifest> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  try {
    const content = await fs.readFile(fullPath, "utf-8");
    return JSON.parse(content) as Manifest;
  } catch (error) {
    return { files: {} };
  }
}
```

### src.walker.fileWalker.saveManifest (lines 60-65)
```typescript
async function saveManifest(rootDir: string, manifest: Manifest): Promise<void> {
  const fullPath = path.join(rootDir, MANIFEST_PATH);
  const dir = path.dirname(fullPath);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(fullPath, JSON.stringify(manifest, null, 2), "utf-8");
}
```

### src.walker.fileWalker.walkProject (lines 70-121)
```typescript
async function walkProject(rootDir: string): Promise<SourceFile[]> {
  const ig = ignore().add(DEFAULT_IGNORE);
  
  // Load .contextignore if present
  try {
    const contextIgnorePath = path.join(rootDir, ".contextignore");
    const contextIgnoreContent = await fs.readFile(contextIgnorePath, "utf-8");
    ig.add(contextIgnoreContent);
  } catch (error) {
    // .contextignore not found, ignore
  }

  // Find all files
  const entries = await fg("**/*", {
    cwd: rootDir,
    absolute: true,
    dot: true,
  });

  const manifest = await loadManifest(rootDir);
  const sourceFiles: SourceFile[] = [];

  for (const absolutePath of entries) {
    const relativePath = path.relative(rootDir, absolutePath);
    
    // Skip ignored files
    if (ig.ignores(relativePath)) {
      continue;
    }

    // Detect language
    const language = detectLanguage(absolutePath);
    if (!language) {
      continue;
    }

    // Check hash
    const hash = await computeHash(absolutePath);
    const oldHash = manifest.files[relativePath];

    if (!oldHash || oldHash !== hash) {
      sourceFiles.push({
        absolutePath,
        relativePath,
        language,
        hash,
      });
    }
  }

  return sourceFiles;
}
```

## File: src/walker/languageDetector.ts

### src.walker.languageDetector.LANGUAGE_MAP (lines 4-17)
```typescript
const LANGUAGE_MAP: Record<string, string> = {
  ".ts": "typescript",
  ".tsx": "tsx",
  ".js": "javascript",
  ".jsx": "javascript",
  ".py": "python",
  ".rs": "rust",
  ".go": "go",
  ".java": "java",
  ".cpp": "cpp",
  ".c": "c",
  ".rb": "ruby",
  ".php": "php",
};
```

### src.walker.languageDetector.detectLanguage (lines 23-33)
```typescript
function detectLanguage(filePath: string): string | null {
  const ext = path.extname(filePath).toLowerCase();
  const lang = LANGUAGE_MAP[ext];

  if (!lang) {
    process.stderr.write(chalk.yellow(`Warning: Unknown file extension "${ext}" for ${filePath}. Skipping.\n`));
    return null;
  }

  return lang;
}
```

## File: tsconfig.json

### tsconfig (lines 1-18)
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Node16",
    "moduleResolution": "Node16",
    "declaration": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "dist",
    "rootDir": "src",
    "lib": ["ES2022"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}

```

