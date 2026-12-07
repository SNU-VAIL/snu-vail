# 홈페이지 수정 가이드

코드를 몰라도 고칠 수 있게 정리한 문서입니다. 모든 글과 사진은 `src/content/`와
`src/assets/` 안에 있고, `main`에 반영되면 몇 분 뒤 사이트가 자동으로 바뀝니다.

## 가장 쉬운 방법: Issue로 요청하기

GitHub 저장소의 **Issues → New issue**에서 양식을 고릅니다.

- **Add news**: 뉴스 한 줄
- **Add publication**: 논문
- **Add or update a member**: 멤버 추가, 사진은 칸에 끌어다 놓기

랩 멤버(org member)가 작성하면 봇이 해당 파일을 만든 Pull Request를 자동으로 올립니다.
확인하고 **Merge**만 누르면 됩니다.

## Claude Code 등 에이전트에게 맡기기

저장소를 연 상태에서 이렇게 말하면 됩니다.

> "2026년 12월 뉴스 추가해줘: 김상윤 학생 논문이 ICRA 2027에 accept됨. highlight로."

에이전트는 `AGENTS.md`를 읽고 `src/content/news/`에 파일 하나를 만든 뒤
`npm run check && npm run build`로 검증합니다.

## 웹에서 직접 고치기

GitHub에서 파일을 열고 연필 아이콘으로 수정한 뒤 **Commit changes**를 누릅니다.

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 뉴스 | `src/content/news/` 에 새 파일 (기존 파일 복사해서 수정) |
| 멤버 정보 | `src/content/people/이름.md` |
| 멤버 사진 | `src/assets/people/` 에 업로드 후 멤버 파일의 `photo:` 경로 |
| 논문 | `src/content/publications/` 에 새 `.yaml` |
| 연구 분야 설명, 그림 | `src/content/research/` |
| 학회 일정 | `src/content/conferences/` |
| 랩 소개, 스폰서, 연락처 | `src/content/settings/site.yaml` |
| 모집 공고 | `src/content/pages/join.md` |

형식이 틀리면 GitHub Actions의 **Check** 또는 **Deploy**가 빨간색으로 실패하고,
어떤 파일의 어떤 칸이 문제인지 알려 줍니다. 실패한 동안 사이트는 이전 상태로 유지됩니다.

각 칸의 의미는 `docs/content-model.md`에 있습니다.

## 학회 목록 관리

매주 월요일 봇이 "Conference list needs updates" issue를 갱신합니다.
다음 해 학회를 추가하거나 TBA 칸을 채우면 issue가 자동으로 닫힙니다.
지난 학회는 페이지에서 자동으로 사라집니다.

## 로컬에서 미리 보기

```bash
npm ci
npm run dev
```

http://localhost:4321 에서 확인합니다. Node 24가 필요합니다.
