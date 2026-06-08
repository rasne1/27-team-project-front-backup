import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "../css/CourseDetail.module.css";
import { courseCreateFetch } from "../../../https/course/courseFetch";
import { CourseForm } from "./CourseForm";

const INITIAL_FORM = {
  courseTitle: "",
  courseDescription: "",
  courseTime: "",
  courseStartDate: "",
  courseEndDate: "",
  envCourseLevel: "080100",
};

export const CourseCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [skillList, setSkillList] = useState([]);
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

  const handleCreate = async () => {
    const body = {
      courseTitle: form.courseTitle,
      courseDescription: form.courseDescription,
      envCourseLevel: form.envCourseLevel,
      courseTime: Number(form.courseTime),
      courseStartDate: form.courseStartDate,
      courseEndDate: form.courseEndDate,
      skillVOList: skillList.map((skill) => ({ skillName: skill.skillName })),
    };

    const result = await courseCreateFetch(body);

    if (result?.status === 200) {
      navigate("/course");
    } else {
      alert(result?.message ?? "강의 등록에 실패했습니다.");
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
      />

      <div className={style.divider} />

      <div className={style.buttonGroup}>
        <button className="cancel-btn" onClick={() => navigate("/course")}>
          취소
        </button>
        <button className="ok-btn" onClick={handleCreate}>
          등록
        </button>
      </div>
    </div>
  );
};
