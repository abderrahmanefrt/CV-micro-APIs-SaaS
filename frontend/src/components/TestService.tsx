import axios from "axios";
import { useState } from "react";
interface Props {
  apiKey: string;
}

function TestService({ apiKey }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [resultat, setResultat] = useState<string | null>(null);

  const handleTest = async () => {
    if(file){
      const formdata = new FormData();
      formdata.append("file", file);

      try {
        const response = await axios.post("http://localhost:8000/api/ocr", formdata, {
          headers: {
            "x-api-key": apiKey
          }
        });

        if (response.status !== 200) {
          throw new Error("Network response was not ok");
        }

        const data = response.data;
        setResultat(data.texte_extrait);
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      <button onClick={handleTest}>Test</button>
      {resultat && <div>Résultat: {resultat}</div>}
    </div>
  );
}

export default TestService;
