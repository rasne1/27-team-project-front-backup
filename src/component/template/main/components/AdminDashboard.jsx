import { useState, useEffect, useCallback } from "react";
import style from "../../css/Dashboard.module.css";
import {
  adminAiReportFetch,
  adminAiReportRefresh,
  adminSkillTrendFetch,
} from "../../../../https/dashboard/adminDashboardFetch";
import { useDispatch, useSelector } from "react-redux";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";

export const AdminDashboard = () => {
  const dispatch = useDispatch();
  const [aiReport, setAiReport] = useState(null);
  const [skillTrend, setSkillTrend] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const surveys = useSelector((store) => store.survey.surveys) ?? [];
  const recentSurveys = surveys.slice(0, 3);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [reportRes, trendRes] = await Promise.all([
        adminAiReportFetch(),
        adminSkillTrendFetch(),
        dispatch(surveyThunks.fetchSurveyList({ pageNo: 1, pageSize: 10 })),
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
    }
  };

  const top3Trend = skillTrend?.trendList?.slice(0, 3) ?? [];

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
                    className={style.pkgItem}
                    style={{ marginBottom: "12px" }}
                  >
                    <div className={style.pkgContent}>
                      <p className={style.pkgName} style={{ fontSize: "14px" }}>
                        {survey.svTitle}{" "}
                        <span
                          style={{
                            color: "#4f46e5",
                            fontWeight: "bold",
                            marginLeft: "8px",
                          }}
                        >
                          {rate}%
                        </span>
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
          <p className={style.infoSectionTitle}>미응답 1:1 문의</p>
          <hr className={style.infoSectionDivider} />
          <div className={style.placeholder}>추후 구성 예정</div>
        </div>
      </div>
    </div>
  );
};
