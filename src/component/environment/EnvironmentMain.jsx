// import { useEffect, useState } from "react";

// import EnvironmentParent from "./EnvironmentParent.jsx";
// import EnvironmentChild from "./EnvironmentChild.jsx";
// import EnvironmentGrandChild from "./EnvironmentGrandChild.jsx";

// import styles from "./css/Environment.module.css";

// import {
//   fetchParentList,
//   fetchChildList,
//   updateEnvironment,
// } from "../../https/environment/environmentFetch";

export default function EnvironmentMain() {
  //   const [parentList, setParentList] = useState([]);
  //   const [childList, setChildList] = useState([]);
  //   const [grandChildList, setGrandChildList] = useState([]);
  //   const [selectedParent, setSelectedParent] = useState(null);
  //   const [selectedChild, setSelectedChild] = useState(null);
  //   const [selectedGrandChild, setSelectedGrandChild] = useState(null);
  //   // 상위 그룹 조회
  //   const loadParentList = async () => {
  //     const result = await fetchParentList();
  //     if (!Array.isArray(result.result)) {
  //       setParentList([]);
  //       return;
  //     }
  //     const sortedList = [...result.result];
  //     sortedList.sort((a, b) => {
  //       const aOrder = a.envOrder ?? 9999;
  //       const bOrder = b.envOrder ?? 9999;
  //       return aOrder - bOrder;
  //     });
  //     setParentList(sortedList);
  //     if (!selectedParent && sortedList.length > 0) {
  //       setSelectedParent(sortedList[0].envId);
  //     }
  //   };
  //   // 하위 그룹 조회
  //   const loadChildList = async (parentId) => {
  //     const result = await fetchChildList(parentId);
  //     if (!Array.isArray(result.result)) {
  //       setChildList([]);
  //       return;
  //     }
  //     const sortedList = [...result.result];
  //     sortedList.sort((a, b) => {
  //       const aOrder = a.envOrder ?? 9999;
  //       const bOrder = b.envOrder ?? 9999;
  //       return aOrder - bOrder;
  //     });
  //     setChildList(sortedList);
  //   };
  //   // 최하위 그룹 조회
  //   const loadGrandChildList = async (childId) => {
  //     const result = await fetchChildList(childId);
  //     if (!Array.isArray(result.result)) {
  //       setGrandChildList([]);
  //       return;
  //     }
  //     const sortedList = [...result.result];
  //     sortedList.sort((a, b) => {
  //       const aOrder = a.envOrder ?? 9999;
  //       const bOrder = b.envOrder ?? 9999;
  //       return aOrder - bOrder;
  //     });
  //     setGrandChildList(sortedList);
  //   };
  //   useEffect(() => {
  //     loadParentList();
  //   }, []);
  //   useEffect(() => {
  //     if (!selectedParent) {
  //       setChildList([]);
  //       setGrandChildList([]);
  //       setSelectedChild(null);
  //       setSelectedGrandChild(null);
  //       return;
  //     }
  //     loadChildList(selectedParent);
  //     setSelectedChild(null);
  //     setSelectedGrandChild(null);
  //     setGrandChildList([]);
  //   }, [selectedParent]);
  //   useEffect(() => {
  //     if (!selectedChild) {
  //       setGrandChildList([]);
  //       setSelectedGrandChild(null);
  //       return;
  //     }
  //     loadGrandChildList(selectedChild);
  //   }, [selectedChild]);
  //   // 상위 추가
  //   const addParent = async () => {
  //     await loadParentList();
  //   };
  //   // 상위 수정
  //   const updateParent = async (envId, newName, newOrder, newLogicName) => {
  //     const response = await updateEnvironment(envId, {
  //       envName: newName,
  //       envOrder: newOrder,
  //       envLogicName: newLogicName,
  //     });
  //     if (!response.result) {
  //       alert("수정 실패");
  //       return;
  //     }
  //     await loadParentList();
  //   };
  //   // 하위 추가
  //   const addChild = async () => {
  //     await loadChildList(selectedParent);
  //   };
  //   // 하위 수정
  //   const updateChild = async (envId, newName, newOrder, newLogicName) => {
  //     const response = await updateEnvironment(envId, {
  //       envName: newName,
  //       envOrder: newOrder,
  //       envLogicName: newLogicName,
  //     });
  //     if (!response.result) {
  //       alert("수정 실패");
  //       return;
  //     }
  //     await loadChildList(selectedParent);
  //   };
  //   // 최하위 추가
  //   const addGrandChild = async () => {
  //     await loadGrandChildList(selectedChild);
  //   };
  //   // 최하위 수정
  //   const updateGrandChild = async (envId, newName, newOrder, newLogicName) => {
  //     const response = await updateEnvironment(envId, {
  //       envName: newName,
  //       envOrder: newOrder,
  //       envLogicName: newLogicName,
  //     });
  //     if (!response.result) {
  //       alert("수정 실패");
  //       return;
  //     }
  //     await loadGrandChildList(selectedChild);
  //   };
  //   const selectedParentName =
  //     parentList.find((item) => item.envId === selectedParent)?.envName || "";
  //   const selectedChildName =
  //     childList.find((item) => item.envId === selectedChild)?.envName || "";
  //   return (
  //     <div className={styles.wrapper}>
  //       <div className={styles.contentArea}>
  //         <EnvironmentParent
  //           parentList={parentList}
  //           selectedParent={selectedParent}
  //           setSelectedParent={setSelectedParent}
  //           addParent={addParent}
  //           updateParent={updateParent}
  //         />
  //         <EnvironmentChild
  //           selectedParentName={selectedParentName}
  //           selectedParent={selectedParent}
  //           childList={childList}
  //           selectedChild={selectedChild}
  //           setSelectedChild={setSelectedChild}
  //           updateChild={updateChild}
  //           addChild={addChild}
  //         />
  //         <EnvironmentGrandChild
  //           selectedChildName={selectedChildName}
  //           selectedChild={selectedChild}
  //           grandChildList={grandChildList}
  //           selectedGrandChild={selectedGrandChild}
  //           setSelectedGrandChild={setSelectedGrandChild}
  //           updateGrandChild={updateGrandChild}
  //           addGrandChild={addGrandChild}
  //         />
  //       </div>
  //     </div>
  //   );
}
