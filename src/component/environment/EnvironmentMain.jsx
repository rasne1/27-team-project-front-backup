import { useEffect, useState } from "react";

import EnvironmentParent from "./EnvironmentParent.jsx";
import EnvironmentChild from "./EnvironmentChild.jsx";
import EnvironmentAddChild from "./EnvironmentAddchild.jsx";

import styles from "./css/Environment.module.css";

import {
  fetchGroupList,
  fetchChildList,
} from "../../https/environment/environmentFetch";

export default function EnvironmentMain() {
  const [parentList, setParentList] = useState([]);

  const [childList, setChildList] = useState([]);

  const [selectedParent, setSelectedParent] = useState("");

  const [selectedChild, setSelectedChild] = useState(null);

  // 상위 그룹 조회
  useEffect(() => {
    const getGroupData = async () => {
      const result = await fetchGroupList();

      if (!Array.isArray(result.result)) {
        return;
      }

      setParentList(result.result);

      if (result.result.length > 0) {
        setSelectedParent(result.result[0].envId);
      }
    };

    getGroupData();
  }, []);

  // 하위 그룹 조회
  useEffect(() => {
    if (!selectedParent) return;

    const getChildData = async () => {
      const result = await fetchChildList(selectedParent);

      if (!Array.isArray(result.result)) {
        return;
      }

      setChildList(result.result);
    };

    getChildData();
  }, [selectedParent]);

  // 상위 추가
  const addParent = (newParent) => {
    setParentList((prev) => [...prev, newParent]);
  };

  // 상위 삭제
  const deleteParent = (envId) => {
    setParentList((prev) => prev.filter((item) => item.envId !== envId));

    if (selectedParent === envId) {
      setSelectedParent("");
      setChildList([]);
    }
  };

  // 상위 수정
  const updateParent = (envId, newName) => {
    setParentList((prev) =>
      prev.map((item) =>
        item.envId === envId
          ? {
              ...item,
              envName: newName,
            }
          : item,
      ),
    );
  };

  // 하위 추가
  const addChild = (newChild) => {
    setChildList((prev) => [...prev, newChild]);
  };

  // 하위 삭제
  const deleteChild = (envId) => {
    setChildList((prev) => prev.filter((item) => item.envId !== envId));
  };

  // 하위 수정
  const updateChild = (envId, newName) => {
    setChildList((prev) =>
      prev.map((item) =>
        item.envId === envId
          ? {
              ...item,
              envName: newName,
              envModifyId: "admin",
              envModifyDate: new Date().toLocaleString(),
            }
          : item,
      ),
    );
  };

  const selectedParentName =
    parentList.find((item) => item.envId === selectedParent)?.envName || "";

  return (
    <div className={styles.wrapper}>
      <div className={styles.contentArea}>
        <EnvironmentParent
          parentList={parentList}
          selectedParent={selectedParent}
          setSelectedParent={setSelectedParent}
          addParent={addParent}
          deleteParent={deleteParent}
          updateParent={updateParent}
        />

        <div className={styles.rightPanel}>
          <EnvironmentAddChild
            selectedParentName={selectedParentName}
            selectedParent={selectedParent}
            addChild={addChild}
            childList={childList}
            setSelectedChild={setSelectedChild}
          />

          <EnvironmentChild
            selectedParentName={selectedParentName}
            childList={childList}
            selectedChild={selectedChild}
            setSelectedChild={setSelectedChild}
            deleteChild={deleteChild}
            updateChild={updateChild}
          />
        </div>
      </div>
    </div>
  );
}
