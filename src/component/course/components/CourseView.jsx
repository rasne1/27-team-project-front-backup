import style from "../css/CourseDetail.module.css";

export const CourseView = ({ course, onEdit }) => {
  return (
    <div className={style.layout}>
      <div className={style.header}>
        <h1 className={style.title}>{course.courseTitle}</h1>
        <span className={style.level}>
          {course.envCourseLevel?.envName} 과정
        </span>
        <p className={style.description}>{course.courseDescription}</p>
      </div>

      <div className={style.divider} />

      <section>
        <h2 className={style.sectionTitle}>강의 정보</h2>
        <div className={style.infoGrid}>
          <div className={style.infoItem}>
            <span className={style.label}>강의 ID</span>
            <span className={style.value}>{course.courseId}</span>
          </div>
          <div className={style.infoItem}>
            <span className={style.label}>총 시간</span>
            <span className={style.value}>{course.courseTime}시간</span>
          </div>
          <div className={style.infoItem}>
            <span className={style.label}>시작일</span>
            <span className={style.value}>
              {course.courseStartDate?.slice(0, 10)}
            </span>
          </div>
          <div className={style.infoItem}>
            <span className={style.label}>종료일</span>
            <span className={style.value}>
              {course.courseEndDate?.slice(0, 10)}
            </span>
          </div>
          <div className={style.infoItem}>
            <span className={style.label}>등록 정보</span>
            <span className={style.value}>
              {course.createId?.admName} | {course.createDate?.slice(0, 10)}
            </span>
          </div>
          <div className={style.infoItem}>
            <span className={style.label}>수정 정보</span>
            <span className={style.value}>
              {course.modifyId?.admName && course.modifyDate
                ? `${course.modifyId.admName} | ${course.modifyDate.slice(0, 10)}`
                : "-"}
            </span>
          </div>
        </div>
      </section>

      <div className={style.divider} />

      <section>
        <h2 className={style.sectionTitle}>기술 스택</h2>
        <div className={style.skillList}>
          {course.skillList?.map((skill) => (
            <span key={skill.skillId} className={style.skillTag}>
              {skill.skillName}
            </span>
          ))}
        </div>
      </section>

      <div className={style.divider} />

      <div className={style.buttonGroup}>
        <button className="cancel-btn">삭제</button>
        <button onClick={onEdit}>수정</button>
      </div>
    </div>
  );
};
