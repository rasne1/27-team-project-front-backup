import { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import styles from "../../../css/UserSkillList.module.css";
import { SkillModal } from "../../../../skill/SkillModal.jsx";
import {
  userSkillFetch,
  userSkillUpdateFetch,
} from "../../../../../https/user/userSkillFetch.js";

const LEVEL_OPTIONS = [
  { label: "초급", value: "080100" },
  { label: "중급", value: "080200" },
  { label: "고급", value: "080300" },
];

const LEVEL_CODE = {
  초급: "080100",
  중급: "080200",
  고급: "080300",
};

const LEVEL_LABEL = {
  "080100": "초급",
  "080200": "중급",
  "080300": "고급",
};

export const UserSkillList = forwardRef(({ isEditing = false }, ref) => {
  const [skillList, setSkillList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);

  useEffect(() => {
    loadSkills();
  }, []);

  useEffect(() => {
    if (!isEditing) loadSkills();
  }, [isEditing]);

  const loadSkills = async () => {
    setIsLoading(true);
    try {
      const result = await userSkillFetch();

      const raw = Array.isArray(result) ? result : (result.body ?? []);
      setSkillList(
        raw.map((s) => ({
          ...s,
          skillLevel:
            LEVEL_CODE[s.envSkillLevel] ?? s.envSkillLevel ?? "080100",
          userSkillUseYear: s.userSkillUseYear ?? 0,
        })),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkillAdd = (skill) => {
    if (
      skillList.some(
        (s) =>
          (s.skillId ?? s.skillName) === (skill.skillId ?? skill.skillName),
      )
    )
      return;
    setSkillList((prev) => [
      ...prev,
      { ...skill, skillLevel: "080100", userSkillUseYear: 0 },
    ]);
  };

  const handleLevelChange = (skillId, skillName, level) => {
    setSkillList((prev) =>
      prev.map((s) =>
        (s.skillId ?? s.skillName) === (skillId ?? skillName)
          ? { ...s, skillLevel: level }
          : s,
      ),
    );
  };

  const handleUseYearChange = (skillId, skillName, year) => {
    setSkillList((prev) =>
      prev.map((s) =>
        (s.skillId ?? s.skillName) === (skillId ?? skillName)
          ? { ...s, userSkillUseYear: Number(year) }
          : s,
      ),
    );
  };

  const handleSkillRemove = (skill) => {
    setSkillList((prev) =>
      prev.filter(
        (s) =>
          (s.skillId ?? s.skillName) !== (skill.skillId ?? skill.skillName),
      ),
    );
  };

  const handleSave = async () => {
    const result = await userSkillUpdateFetch({
      userSkillList: skillList.map((s) => ({
        skillId: s.skillId ?? null,
        skillName: s.skillName,
        envSkillLevel: s.skillLevel ?? "080100",
        userSkillUseYear: s.userSkillUseYear ?? 0,
      })),
    });
    if (result.errors || !result.body) {
      alert(result.message ?? "기술 스택 수정에 실패했습니다.");
      return false;
    }
    await loadSkills();
    return true;
  };

  useImperativeHandle(ref, () => ({
    save: handleSave,
  }));

  return (
    <section>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>기술 스택</h2>
        {isEditing && (
          <button
            className={styles.addButton}
            onClick={() => setIsSkillModalOpen(true)}
          >
            + 기술 추가
          </button>
        )}
      </div>

      {isLoading ? (
        <p className={styles.empty}>불러오는 중...</p>
      ) : isEditing ? (
        <div className={styles.skillEditList}>
          {skillList.length === 0 && (
            <p className={styles.empty}>기술 스택을 추가해주세요.</p>
          )}
          {skillList.map((skill) => (
            <span
              key={skill.userSkillId ?? skill.skillId ?? skill.skillName}
              className={styles.skillTagEdit}
            >
              <span className={styles.skillName}>{skill.skillName}</span>

              <select
                className={styles.levelSelect}
                value={skill.skillLevel ?? "080100"}
                onChange={(e) =>
                  handleLevelChange(
                    skill.skillId,
                    skill.skillName,
                    e.target.value,
                  )
                }
              >
                {LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <div className={styles.useYearWrapper}>
                <input
                  type="number"
                  className={styles.useYearInput}
                  value={skill.userSkillUseYear ?? 0}
                  min={0}
                  max={50}
                  onChange={(e) =>
                    handleUseYearChange(
                      skill.skillId,
                      skill.skillName,
                      e.target.value,
                    )
                  }
                />
                <span className={styles.useYearLabel}>년</span>
              </div>

              <button
                className={styles.skillRemove}
                onClick={() => handleSkillRemove(skill)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      ) : (
        <div className={styles.skillList}>
          {skillList.length === 0 ? (
            <p className={styles.empty}>등록된 기술 스택이 없습니다.</p>
          ) : (
            skillList.map((skill) => (
              <div
                key={skill.userSkillId ?? skill.skillId ?? skill.skillName}
                className={styles.skillItem}
              >
                <span className={styles.skillName}>{skill.skillName}</span>
                <span className={styles.skillLevel}>
                  {LEVEL_LABEL[skill.skillLevel] ?? skill.envSkillLevel ?? "-"}
                </span>
                {skill.userSkillUseYear > 0 && (
                  <span className={styles.skillUseYear}>
                    {skill.userSkillUseYear}년
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {isSkillModalOpen && (
        <SkillModal
          currentSkills={skillList}
          onAdd={handleSkillAdd}
          onClose={() => setIsSkillModalOpen(false)}
        />
      )}
    </section>
  );
});
