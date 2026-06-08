import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice.js";
import { Input } from "../../../template/Input.jsx";
import styles from "./MemberSelectModal.module.css";

const MemberSelectModal = ({ onConfirm, onCancel }) => {
  const dispatch = useDispatch();
  const { allUsers } = useSelector((state) => state.survey);

  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    dispatch(surveyThunks.getAllUsers({ currentPage: 1, pageSize: 9999 }));
  }, [dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchKeyword]);

  const onSearchChangeHandler = (e) => {
    setSearchKeyword(e.target.value);
  };

  const onCheckboxChangeHandler = (usrId) => {
    setSelectedIds((prev) =>
      prev.includes(usrId)
        ? prev.filter((id) => id !== usrId)
        : [...prev, usrId],
    );
  };

  const filteredUsers = (allUsers ?? []).filter(
    (u) =>
      !searchKeyword ||
      u.usrName?.includes(searchKeyword) ||
      u.usrCompanyName?.includes(searchKeyword) ||
      u.usrEmail?.includes(searchKeyword),
  );

  const indexOfLastUser = currentPage * itemsPerPage;
  const indexOfFirstUser = indexOfLastUser - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  let startPage = 1;
  let endPage = totalPages;

  if (totalPages > 5) {
    if (currentPage <= 3) {
      startPage = 1;
      endPage = 5;
    } else if (currentPage + 2 >= totalPages) {
      startPage = totalPages - 4;
      endPage = totalPages;
    } else {
      startPage = currentPage - 2;
      endPage = currentPage + 2;
    }
  }

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  const isAllSelected =
    filteredUsers.length > 0 &&
    filteredUsers.every((u) => selectedIds.includes(u.usrId));

  const onSelectAllClickHandler = () => {
    const allFilteredIds = filteredUsers.map((u) => u.usrId);
    if (isAllSelected) {
      setSelectedIds((prev) =>
        prev.filter((id) => !allFilteredIds.includes(id)),
      );
    } else {
      setSelectedIds((prev) => [...new Set([...prev, ...allFilteredIds])]);
    }
  };

  const onConfirmButtonClickHandler = () => {
    if (selectedIds.length === 0) {
      alert("참여할 회원을 선택해주세요.");
      return;
    }
    const ok = window.confirm(
      `선택한 ${selectedIds.length}명에게 이메일을 발송하고 진행중으로 변경하시겠습니까?`,
    );
    if (!ok) return;
    const targetUsers = allUsers
      .filter((user) => selectedIds.includes(user.usrId))
      .map((user) => ({
        usrId: user.usrId,
        usrPkId: user.usrPkId,
      }));
    onConfirm(targetUsers);
  };

  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.select} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.modalTitle}>참여 회원 선택</h3>

        <div className={styles.memberModalSearch}>
          <Input
            type="text"
            placeholder="이름, 회사명, 이메일 검색"
            value={searchKeyword}
            onChange={onSearchChangeHandler}
            className={styles.memberSearchInput}
          />
          <button
            type="button"
            className={styles.btnSelectAll}
            onClick={onSelectAllClickHandler}
          >
            {isAllSelected ? "전체 해제" : "전체 선택"}
          </button>
        </div>

        <div className={styles.memberSelectInfo}>
          전체 <span>{filteredUsers.length}</span>명 중{" "}
          <strong>{selectedIds.length}명</strong> 선택됨
        </div>

        <div className={styles.memberList}>
          {currentUsers.length === 0 ? (
            <div className={styles.memberEmpty}>조회된 회원이 없습니다.</div>
          ) : (
            currentUsers.map((user) => (
              <label key={user.usrId} className={styles.memberItem}>
                <Input
                  type="checkbox"
                  checked={selectedIds.includes(user.usrId)}
                  onChange={() => onCheckboxChangeHandler(user.usrId)}
                  className={styles.checkboxInput}
                />
                <span className={styles.memberName}>{user.usrName}</span>
                {user.usrCompanyName && (
                  <span className={styles.memberCompany}>
                    {user.usrCompanyName}
                  </span>
                )}
              </label>
            ))
          )}
        </div>

        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={styles.btnPage}
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
            >
              &lt;&lt;
            </button>
            <button
              className={styles.btnPage}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >
              &lt;
            </button>

            {pageNumbers.map((num) => (
              <button
                key={num}
                className={`${styles.btnPage} ${currentPage === num ? styles.active : ""}`}
                onClick={() => setCurrentPage(num)}
              >
                {num}
              </button>
            ))}

            <button
              className={styles.btnPage}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              &gt;
            </button>
            <button
              className={styles.btnPage}
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
            >
              &gt;&gt;
            </button>
          </div>
        )}

        <div className={styles.modalActions}>
          <button type="button" className={styles.btnCancel} onClick={onCancel}>
            취소
          </button>
          <button
            type="button"
            className={styles.btnConfirm}
            onClick={onConfirmButtonClickHandler}
          >
            선택 완료 및 이메일 발송
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemberSelectModal;
