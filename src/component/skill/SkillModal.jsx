import { useState, useEffect } from "react";
import style from "./css/SkillModal.module.css";
import { skillSearchFetch } from "../../https/skill/skillFetch";

export const SkillModal = ({ currentSkills, onAdd, onClose }) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);
  const [skillOptions, setSkillOptions] = useState([]);

  useEffect(() => {
    if (!query.trim()) {
      setSkillOptions([]);
      return;
    }
    const fetchSkills = async () => {
      const result = await skillSearchFetch(query.trim());
      setSkillOptions(Array.isArray(result) ? result : []);
    };
    fetchSkills();
  }, [query]);

  const isAlreadyAdded = (skillId) =>
    currentSkills.some((s) => s.skillId === skillId);

  const isSelected = (skillId) => selected.some((s) => s.skillId === skillId);

  const hasExactMatch = skillOptions.some(
    (s) => s.skillName.toLowerCase() === query.trim().toLowerCase(),
  );

  const showAddNew = query.trim() && !hasExactMatch;

  const handleToggle = (skill) => {
    if (isAlreadyAdded(skill.skillId)) return;
    if (isSelected(skill.skillId)) {
      setSelected((prev) => prev.filter((s) => s.skillId !== skill.skillId));
    } else {
      setSelected((prev) => [...prev, skill]);
    }
  };

  const handleAddNew = () => {
    if (selected.some((s) => s.skillName === query.trim())) return;
    setSelected((prev) => [...prev, { skillName: query.trim() }]);
    setQuery("");
  };

  const handleConfirm = () => {
    selected.forEach((skill) => onAdd(skill));
    onClose();
  };

  return (
    <div className={style.overlay} onClick={onClose}>
      <div className={style.modal} onClick={(e) => e.stopPropagation()}>
        <div className={style.modalHeader}>
          <h3 className={style.modalTitle}>기술 추가</h3>
          <button className={style.closeButton} onClick={onClose}>
            ×
          </button>
        </div>

        <input
          className={style.searchInput}
          type="text"
          placeholder="기술 이름을 검색하세요"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />

        <div className={style.resultBox}>
          {!query.trim() && (
            <p className={style.placeholder}>검색어를 입력해주세요</p>
          )}

          {showAddNew && (
            <button className={style.addNewItem} onClick={handleAddNew}>
              <span>"{query.trim()}"</span>
              <span className={style.addHint}>+ 새 기술로 추가</span>
            </button>
          )}

          {skillOptions.map((skill) => {
            const added = isAlreadyAdded(skill.skillId);
            const sel = isSelected(skill.skillId);
            return (
              <button
                key={skill.skillId}
                className={`${style.resultItem} ${added ? style.added : ""} ${sel ? style.selected : ""}`}
                onClick={() => handleToggle(skill)}
                disabled={added}
              >
                <span>{skill.skillName}</span>
                {added && <span className={style.check}>✓ 추가됨</span>}
                {!added && sel && <span className={style.check}>✓ 선택</span>}
                {!added && !sel && (
                  <span className={style.addHint}>+ 추가</span>
                )}
              </button>
            );
          })}
        </div>

        {selected.length > 0 && (
          <div className={style.selectedPreview}>
            {selected.map((skill, index) => (
              <span
                key={skill.skillId ?? `new-${index}`}
                className={style.selectedTag}
              >
                {skill.skillName}
                <button
                  className={style.removeTag}
                  onClick={() =>
                    skill.skillId
                      ? handleToggle(skill)
                      : setSelected((prev) =>
                          prev.filter((s) => s.skillName !== skill.skillName),
                        )
                  }
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <div className={style.modalFooter}>
          <button className={style.cancelBtn} onClick={onClose}>
            취소
          </button>
          <button onClick={handleConfirm}>
            확인 {selected.length > 0 && `(${selected.length})`}
          </button>
        </div>
      </div>
    </div>
  );
};
