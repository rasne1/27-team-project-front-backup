import { ToolkitProvider } from "./toolkit/ToolkitProvider.jsx";
import { RouterAppProvider } from "./router/RouterAppProvider.jsx";
import SurveyCreate from "./component/surveycreate/SurveyCreate.jsx";
import SurveyPage from "./component/survey/SurveyPage.jsx";
import SurveyMember from "./component/surveymember/SurveyMember.jsx";

function App() {
  // return (
  //   <ToolkitProvider>
  //     <RouterAppProvider/>
  //   </ToolkitProvider>
  // )
  // return <SurveyCreate />;
  // return <SurveyPage />;
  return <SurveyMember />;
}

export default App;
