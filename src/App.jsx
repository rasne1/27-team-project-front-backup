import { ToolkitProvider } from "./toolkit/ToolkitProvider.jsx";
import { RouterAppProvider } from "./router/RouterAppProvider.jsx";
import SurveyAnswerList from "./component/surveyanswer/SurveyAnswerList.jsx";

function App() {
  // return (
  //   <ToolkitProvider>
  //     <RouterAppProvider/>
  //   </ToolkitProvider>
  // )
  return <SurveyAnswerList />;
}

export default App;
