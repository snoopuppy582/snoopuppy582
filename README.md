# 문건호 · Geonho Moon

경희대학교 소프트웨어융합학과에서 게임과 AI 서비스를 만듭니다.

### 마지날리아

주문을 쓰려면 마우스로 문양을 그립니다. 플레이어가 그린 모양이 전투에서는 스킬이 되고, 퍼즐에서는 답이 됩니다.

[![두 획을 차례로 그려 X 문양을 완성하는 장면](assets/marginalia-preview.gif)](https://snoopuppy582.github.io/snoopuppy582/)

**[문양 하나 그려보기 ↗](https://snoopuppy582.github.io/snoopuppy582/)**
<br>마지날리아 · 6인 팀장 / 게임 기획·문양 인식 개발

교내 예술적인 소프트웨어 프로젝트 공모전 대상(실감미디어) · BGU 심사위원상 · 전국 실감미디어 경진대회 우수상(COSS협의회장상)

### 다른 프로젝트

| 프로젝트 | 맡은 일 |
| --- | --- |
| [이어집](https://ieojip-vr-demo.vercel.app/) | 팀장으로 대학가 원룸을 VR로 둘러보고 방문할 집을 고르는 서비스를 기획하고 웹 시제품을 개발·배포했습니다. Let's Go! COSS 스타트업 경진대회 최우수상. |
| [이어줄게](https://ieojulge.vercel.app/) | 팀장으로 첨성대 3D 체험과 AI 이미지 창작을 잇는 서비스를 기획하고 웹 개발·배포·발표를 맡았습니다. 경희대학교 AI·SW 해커톤 KHUTHON 우수상. |
| [소리결](https://play.google.com/store/apps/details?id=com.snoopuppy582.aivoicedetector) | 사람과 AI의 음성을 분석해 KCC에서 발표하고, 음성 분석 기능부터 안드로이드 앱 개발과 구글 플레이 출시까지 혼자 맡았습니다. |

### 오픈소스

[NumPy #31985](https://github.com/numpy/numpy/pull/31985)에서 큰 인덱스 배열을 좌표로 바꿀 때 조용히 잘못된 값이 나오는 문제를 고쳤습니다. 내부 반복자의 C 코드를 수정하고 회귀 테스트 두 건을 추가했습니다.

<details>
<summary>다른 오픈소스 기여 보기</summary>

| Project | Contribution |
| --- | --- |
| `evanw/esbuild` | Fixed CSS minification that removed a required leading nesting selector when another `&` appeared inside `:not()` or `:is()`. [#4500](https://github.com/evanw/esbuild/pull/4500) |
| `open-multi-agent/open-multi-agent` | Fixed detached POSIX descendant cleanup when the direct child exits before stream closure, backed by a lifecycle regression and 1,392 full Linux tests. [#390](https://github.com/open-multi-agent/open-multi-agent/pull/390) |
| `AcademySoftwareFoundation/rez` | Fixed PowerShell exit-status handling that could overwrite `$?` and treat a failed command as successful. [#2109](https://github.com/AcademySoftwareFoundation/rez/pull/2109) |
| `sktime/sktime` | Extended PAA and FeatureSelection estimator coverage with distinct, validated test parameter sets. [#10231](https://github.com/sktime/sktime/pull/10231), [#10232](https://github.com/sktime/sktime/pull/10232) |
| `python-semantic-release/python-semantic-release` | Prevented credentials embedded in HTTPS git URLs from leaking into debug logs; released in v10.6.0. [#1445](https://github.com/python-semantic-release/python-semantic-release/pull/1445) |
| `pydantic/logfire` | Clarified ambiguous instrumentation recommendations and covered two-package grammar after review. [#1926](https://github.com/pydantic/logfire/pull/1926) |
| `Qiskit/ecosystem` | Added network-isolated Julia metadata tests, reaching 91% focused coverage through three review rounds. [#1143](https://github.com/Qiskit/ecosystem/pull/1143) |
| `SchemaStore/schemastore` | Fixed pytest `ini_options` schema annotations for editor/tooling behavior. [#5688](https://github.com/SchemaStore/schemastore/pull/5688) |
| `OWASP/Agent-Security-Regression-Harness` | Hardened malformed trace-item validation and added fail-closed `allowed_tools` checks for agent security regressions. [#104](https://github.com/OWASP/Agent-Security-Regression-Harness/pull/104), [#105](https://github.com/OWASP/Agent-Security-Regression-Harness/pull/105) |
| `MemTensor/MemOS` | Added `mem_feedback` workflow coverage after maintainer review. [#1715](https://github.com/MemTensor/MemOS/pull/1715) |
| `jupyter-ai-contrib/jupyter-server-documents` | Fixed a release-blocking CI dependency issue with a focused constraint. [#236](https://github.com/jupyter-ai-contrib/jupyter-server-documents/pull/236) |
| `dev-five-git` | Improved `devup-ui` docs and added a safe `braillify` testcase-report workflow. [devup-ui #612](https://github.com/dev-five-git/devup-ui/pull/612), [#613](https://github.com/dev-five-git/devup-ui/pull/613), [braillify #163](https://github.com/dev-five-git/braillify/pull/163) |
| `mloda-ai/mloda` | Fixed Windows-local CI/test portability issues and removed stale security-scan suppression code. [#423](https://github.com/mloda-ai/mloda/pull/423), [#426](https://github.com/mloda-ai/mloda/pull/426), [#427](https://github.com/mloda-ai/mloda/pull/427) |
| `neo4j-labs/neocarta` | Fixed Neo4j embeddings driver ownership and added regression coverage for sync/async runs. [#130](https://github.com/neo4j-labs/neocarta/pull/130) |
| `WXYC/library-metadata-lookup` | Fixed Discogs token rotation health checks and strict-search label sentinels. [#291](https://github.com/WXYC/library-metadata-lookup/pull/291), [#292](https://github.com/WXYC/library-metadata-lookup/pull/292) |
| `rocky-data/rocky` | Added Dagster backlog-cap edge-case coverage after matching a focused issue. [#504](https://github.com/rocky-data/rocky/pull/504) |
| `razbuild/raztint` | Added ANSI background color helpers with tests and docs. [#5](https://github.com/razbuild/raztint/pull/5) |
| `NugrahaPancaWibisana/floe` | Added offline unit coverage for finance helpers and edge behavior. [#34](https://github.com/NugrahaPancaWibisana/floe/pull/34) |

</details>

<details>
<summary>교육과 그 밖의 활동</summary>

- 아이펠 AI 리서치 KDT 6개월 수료
- 한국수목원정원관리원 AI 콘텐츠 공모전 최우수상

| Event | Result | Role | Link |
| --- | --- | --- | --- |
| 2030 Unification Hackathon | Finalist, 4th place | Frontend and deployment | [Repository](https://github.com/snoopuppy582/douri-unification-hackathon-react-tailwind) |
| Honam ICT Coding Challenge Hackathon | 7th / 50 teams | Solo planning, full-stack development, TensorFlow tuning, presentation | [Prototype](https://jejurecycle-h18ft7h8h-snoopuppy582s-projects.vercel.app/) / [Renewal](https://jejurecycle.vercel.app/) |
| BDACS Blockchain Ideathon | Finalist | Solo planning, prototype, presentation | [Event](https://www.bdacs.co.kr/en/news/BDACS%201DAY%20Ideathon) |
| Fastcampus Builderthon | Finalist | VS Code extension, agent workflow, UI design | [Demo](https://youtu.be/6G7frejSEls?si=NGyzcT3KadPtc0an) |
| DACON Scam & Phishing Prevention Challenge | Submitted | React AI logic, search AI logic, DB/server integration | [Demo](https://www.youtube.com/watch?v=my0cum_Loy8&t=19s) |
| Kyung Hee Lockathon | Participant | React Native frontend development | - |

</details>

[2026년 GitHub 활동을 3D 도시로 보기](https://aprilnh7.github.io/gitcity/?user=snoopuppy582&range=2026&theme=neon) · [이메일](mailto:mnb0968@naver.com)
