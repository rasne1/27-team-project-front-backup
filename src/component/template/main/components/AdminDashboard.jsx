import { useState, useEffect, useCallback } from "react";
import style from "../../css/Dashboard.module.css";
import {
  adminAiReportFetch,
  adminAiReportRefresh,
  adminSkillTrendFetch,
} from "../../../../https/dashboard/adminDashboardFetch";
import { useDispatch, useSelector } from "react-redux";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";
import { maskName } from "../../../../utils/maskUtils";
import { Link } from "react-router-dom";
import { faqThunks } from "../../../../toolkit/slices/faqSlice";

export const AdminDashboard = () => {
  const dispatch = useDispatch();
  const [aiReport, setAiReport] = useState(null);
  const [skillTrend, setSkillTrend] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const { qnaList } = useSelector((store) => store.faq);

  const dispatcher = useDispatch();

  const surveys = useSelector((store) => store.survey.surveys) ?? [];
  const recentSurveys = surveys.slice(0, 3);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [reportRes, trendRes] = await Promise.all([
        adminAiReportFetch(),
        adminSkillTrendFetch(),
        // dispatch(surveyThunks.fetchSurveyList({ pageNo: 1, pageSize: 10 })),
      ]);

      setAiReport(reportRes);
      setSkillTrend(trendRes);
    } catch (e) {
      console.error("대시보드 로드 실패", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
    dispatcher(faqThunks.questionsList({ qnaState: "N" }, 1, 10));
  }, [loadAll]);

  const onClickRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await adminAiReportRefresh();
      await loadAll();
    } catch (e) {
      console.error("AI 분석 실행 실패", e);
    } finally {
      setRefreshing(false);
      window.location.reload();
    }
  };

  const top3Trend = skillTrend?.trendList?.slice(0, 3) ?? [];

  const unansweredAllQnaList = qnaList.filter(
    (inquiry) => inquiry.qnaState === "N",
  );

  const unansweredQnaList = unansweredAllQnaList.slice(0, 5);
  return (
    <div className={style.dashWrap}>
      <div className={style.col}>
        <div className={style.colTitleRow}>
          <span className={style.colTitle}>AI 분석 현황</span>
          <button
            className={style.refreshBtn}
            onClick={onClickRefresh}
            disabled={refreshing}
          >
            {refreshing ? "분석 중..." : "분석 실행"}
          </button>
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>
            공통 약점 분석
            {aiReport?.generatedAt && (
              <span className={style.generatedAt}>
                &nbsp;· {aiReport.generatedAt}
              </span>
            )}
          </p>
          <hr className={style.infoSectionDivider} />
          <div className={style.weaknessText}>
            {loading
              ? "불러오는 중..."
              : (aiReport?.weaknessComment?.map((comment, idx) => (
                  <p key={idx}>- {comment}</p>
                )) ?? "분석 실행 버튼을 눌러주세요.")}
          </div>
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>추천 강의 개설</p>
          <hr className={style.infoSectionDivider} />
          {aiReport?.packageList?.length > 0 ? (
            aiReport.packageList.map((pkg, idx) => (
              <div key={idx} className={style.pkgItem}>
                <span className={style.pkgRank}>{idx + 1}</span>
                <div className={style.pkgContent}>
                  <p className={style.pkgName}>{pkg.packageName}</p>
                  <p className={style.pkgReason}>{pkg.reason}</p>
                </div>
              </div>
            ))
          ) : (
            <p className={style.emptyText}>분석 실행 버튼을 눌러주세요.</p>
          )}
        </div>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>
            인기 스킬 Top 3
            {skillTrend?.generatedAt && (
              <span className={style.generatedAt}>
                &nbsp;· {skillTrend.generatedAt}
              </span>
            )}
          </p>
          <hr className={style.infoSectionDivider} />
          {top3Trend.length > 0 ? (
            top3Trend.map((item, idx) => (
              <div key={idx} className={style.trendItem}>
                <div className={style.trendInfo}>
                  <span className={style.trendRankBadge}>{idx + 1}</span>
                  <span className={style.trendName}>{item.skillName}</span>
                </div>
                <p className={style.trendMeta}>
                  보유자 {item.userCount}명 &nbsp;·&nbsp; 평균 {item.avgUseYear}
                  년
                </p>
                <div className={style.trendBarWrap}>
                  <div
                    className={style.trendBar}
                    style={{ width: `${Math.min(item.userCount * 20, 100)}%` }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className={style.emptyText}>분석 실행 버튼을 눌러주세요.</p>
          )}
        </div>
      </div>

      <div className={style.col}>
        <span className={style.colTitle}>운영 현황</span>

        <div className={style.infoSection}>
          <p className={style.infoSectionTitle}>진행 중인 설문 참여율</p>
          <hr className={style.infoSectionDivider} />
          <div className={style.surveyRateList}>
            {recentSurveys.length > 0 ? (
              recentSurveys.map((survey) => {
                const rate =
                  survey.svTrgtCount === 0
                    ? "0.0"
                    : ((survey.cntSbmtId / survey.svTrgtCount) * 100).toFixed(
                        1,
                      );
                return (
                  <div
                    key={survey.svId}
                    className={`${style.pkgItem} ${style.surveyRateItem}`}
                  >
                    <div className={style.pkgContent}>
                      <p className={style.pkgName}>
                        {survey.svTitle}{" "}
                        <span className={style.ratePercent}>{rate}%</span>
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className={style.emptyText}>등록된 설문 조사가 없습니다.</p>
            )}
          </div>
        </div>

        <div className={style.infoSection}>
          <div className={style.inquiryLayout}>
            <p className={style.infoSectionTitle}>미응답 1:1 문의</p>
            <div className={style.moreWrap}>
              <Link to="/inq" className={style.moreLink}>
                더보기 +
              </Link>
            </div>
          </div>
          <hr className={style.infoSectionDivider} />
          <div className={style.placeholder}>
            {unansweredQnaList.length === 0 ? (
              <div>미답변 질문이 없습니다.</div>
            ) : (
              <>
                <table className={style.inquiryTable}>
                  <tbody>
                    {unansweredQnaList.map((inquiry) => (
                      <tr
                        key={inquiry.qnaId}
                        className={
                          inquiry.qnaState === "N" && inquiry.calculatedDate > 3
                            ? style.waitRow
                            : style.normalRow
                        }
                      >
                        <td>{inquiry.qnaEnvName}</td>

                        <td>
                          {inquiry.qnaState === "N" ? "답변 대기" : "답변 완료"}
                        </td>

                        <td>{inquiry.calculatedDate}일</td>

                        <td>{maskName(inquiry.qnaName)}</td>

                        <td className={style.inquiryTitle}>
                          <Link
                            to={`/answer/api/question/${inquiry.qnaId}`}
                            className={`${style.inquiryLink} ${
                              inquiry.qnaState === "N" &&
                              inquiry.calculatedDate > 3
                                ? style.waitRow
                                : style.normalRow
                            }`}
                          >
                            {inquiry.qnaTitle}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
