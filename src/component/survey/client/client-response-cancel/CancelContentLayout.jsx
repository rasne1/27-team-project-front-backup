import LeftArea from "./LeftArea";
import RightArea from "./RightArea";

const CancelContentLayout = ({
  currentSurvey,
  checked,
  setChecked,
  surveys,
  getStatusClassName,
}) => {
  console.log("부모 surveys:", surveys);

  return (
    <div className="content-layout">
      <LeftArea
        currentSurvey={currentSurvey}
        checked={checked}
        setChecked={setChecked}
      />

      <RightArea surveys={surveys} getStatusClassName={getStatusClassName} />
    </div>
  );
};

export default CancelContentLayout;
