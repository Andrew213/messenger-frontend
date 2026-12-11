import { Button } from "@base-ui/react";
import { SplashScreen } from "./screens/SplashScreen";
import { useState } from "react";
import request from "./api/axios";

function App() {
  const [data, setData] = useState();

  const handleClick = async () => {
    const response = await request({ method: "GET", url: "/test" });
    console.log({ response });
    if (response.status === 200) {
      setData(response.data);
    }
  };
  return (
    <>
      <Button onClick={handleClick}>CLICK</Button>
      <p>{data}</p>
      <SplashScreen />
    </>
  );
}

export default App;
