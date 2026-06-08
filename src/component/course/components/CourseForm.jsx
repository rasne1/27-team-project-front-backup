import style from "../css/CourseDetail.module.css";
import { Input } from "../../template/Input";
import { SkillModal } from "../../skill/SkillModal";

const LEVEL_OPTIONS = [
  { label: "초급", value: "080100" },
  { label: "중급", value: "080200" },
  { label: "고급", value: "080300" },
];

export const CourseForm = ({
  form,
  onChange,
  skillList,
  onSkillAdd,
  onSkillRemove,
  isSkillModalOpen,
  onSkillModalOpen,
  onSkillModalClose,
  courseId,
}) => {
  return (
    <>
      <div className={style.header}>
        <div className={style.titleRow}>
          <div className={style.fieldGroup}>
            <label className={style.fieldLabel} htmlFor="courseTitle">
              강의 제목
            </label>
            <input
              id="courseTitle"
              className={style.textInput}
              value={form.courseTitle}
              onChange={onChange}
            />
          </div>
          <div className={style.fieldGroup}>
            <label className={style.fieldLabel} htmlFor="envCourseLevel">
              난이도
            </label>
            <select
              id="envCourseLevel"
              className={style.levelSelect}
              value={form.envCourseLevel}
              onChange={onChange}
            >
              {LEVEL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={style.fieldGroup} style={{ marginTop: "16px" }}>
          <label className={style.fieldLabel} htmlFor="courseDescription">
            강의 개요
          </label>
          <textarea
            id="courseDescription"
            className={style.descriptionTextarea}
            value={form.courseDescription}
            onChange={onChange}
            rows={4}
          />
        </div>
      </div>

      <div className={style.divider} />

      <section>
        <h2 className={style.sectionTitle}>강의 정보</h2>
        <div className={style.infoGrid}>
          {courseId && (
            <div className={style.infoItem}>
              <span className={style.label}>강의 ID</span>
              <span className={style.value}>{courseId}</span>
            </div>
          )}
          <div className={style.infoItem}>
            <span className={style.label}>총 시간</span>
            <Input
              id="courseTime"
              type="number"
              value={form.courseTime}
              onChange={onChange}
            />
          </div>
          <div className={style.infoItem}>
            <span className={style.label}>시작일</span>
            <Input
              id="courseStartDate"
              type="date"
              value={form.courseStartDate}
              onChange={onChange}
            />
          </div>
          <div className={style.infoItem}>
            <span className={style.label}>종료일</span>
            <Input
              id="courseEndDate"
              type="date"
              value={form.courseEndDate}
              onChange={onChange}
            />
          </div>
        </div>
      </section>

      <div className={style.divider} />

      <section>
        <div className={style.sectionHeader}>
          <h2 className={style.sectionTitle}>기술 스택</h2>
          <button className={style.addButton} onClick={onSkillModalOpen}>
            + 기술 추가
          </button>
        </div>
        <div className={style.skillList}>
          {skillList.map((skill) => (
            <span
              key={skill.skillId ?? skill.skillName}
              className={style.skillTagEdit}
            >
              {skill.skillName}
              <button
                className={`cancel-btn ${style.skillRemove}`}
                onClick={() => onSkillRemove(skill)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </section>

      {isSkillModalOpen && (
        <SkillModal
          currentSkills={skillList}
          onAdd={onSkillAdd}
          onClose={onSkillModalClose}
        />
      )}
    </>
  );
};
