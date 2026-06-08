import { useState } from "react";
import style from "../css/CourseDetail.module.css";
import { courseUpdateFetch } from "../../../https/course/courseFetch";
import { CourseForm } from "./CourseForm";

export const CourseEdit = ({ course, onCancel }) => {
  const [form, setForm] = useState({
    courseTitle: course.courseTitle,
    courseDescription: course.courseDescription,
    courseTime: course.courseTime,
    courseStartDate: course.courseStartDate?.slice(0, 10),
    courseEndDate: course.courseEndDate?.slice(0, 10),
    envCourseLevel: course.envCourseLevel?.envId ?? "080100",
  });
  const [skillList, setSkillList] = useState(course.skillList ?? []);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSkillAdd = (skill) => {
    if (
      skillList.some(
        (s) =>
          (s.skillId ?? s.skillName) === (skill.skillId ?? skill.skillName),
      )
    )
      return;
    setSkillList((prev) => [...prev, skill]);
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
    const body = {
      courseId: course.courseId,
      courseTitle: form.courseTitle,
      courseDescription: form.courseDescription,
      envCourseLevel: form.envCourseLevel,
      courseTime: Number(form.courseTime),
      courseStartDate: form.courseStartDate,
      courseEndDate: form.courseEndDate,
      skillVOList: skillList.map((skill) => ({ skillName: skill.skillName })),
    };

    await courseUpdateFetch(body);
    window.location.reload();
  };

  const handleDelete = () => {
    if (window.confirm("정말로 이 강의를 삭제하시겠습니까?")) {
      alert("강의가 삭제되었습니다.");
    }
  };

  return (
    <div className={style.layout}>
      <CourseForm
        form={form}
        onChange={handleChange}
        skillList={skillList}
        onSkillAdd={handleSkillAdd}
        onSkillRemove={handleSkillRemove}
        isSkillModalOpen={isSkillModalOpen}
        onSkillModalOpen={() => setIsSkillModalOpen(true)}
        onSkillModalClose={() => setIsSkillModalOpen(false)}
        courseId={course.courseId}
      />

      <div className={style.divider} />

      <div className={style.buttonGroup}>
        <button className="cancel-btn" onClick={handleDelete}>
          삭제
        </button>
        <button className="cancel-btn" onClick={onCancel}>
          취소
        </button>
        <button className="ok-btn" onClick={handleSave}>
          저장
        </button>
      </div>
    </div>
  );
};
