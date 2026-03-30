import { Loader2 } from "lucide-react";


function Loader(){
    return <div className="flex justify-center items-center h-screen">
      <Loader2 style={{animation:"spin 1s linear infinite"}}/>
      </div>
  }
  export default Loader;