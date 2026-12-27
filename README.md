<div align="center">

<h1>MilliUlsan</h1>

<h3>나만의 울산 정보판</h3>

울산의 날씨와 축제, 병원, 문화시설 중 필요한 정보만 골라 보는 대시보드

[서비스 바로가기](https://milli-ulsan.vercel.app)

</div>

<br />

<table>
  <tr>
    <td width="50%" valign="top"><img src="https://raw.githubusercontent.com/ghida5130/image-assets/refs/heads/main/comma/projects/milliulsan/milliulsan_1.webp" width="100%" alt="날씨와 달력, 시계 모듈이 배치된 메인 화면" /></td>
    <td width="50%" valign="top"><img src="https://raw.githubusercontent.com/ghida5130/image-assets/refs/heads/main/comma/projects/milliulsan/milliulsan_2.webp" width="100%" alt="다크 모드를 적용한 메인 화면" /></td>
  </tr>
  <tr>
    <td align="center">메인 화면</td>
    <td align="center">다크 모드</td>
  </tr>
</table>

<br />

## 프로젝트 소개

울산에 살면서도 어떤 명소가 있고 언제 축제가 열리는지 모르는 경우가 많았습니다. 축제와 병원, 날씨를 확인하려면 각각 다른 사이트를 찾아야 하는 것도 번거로웠습니다.

사람마다 자주 보는 정보가 다르기 때문에 필요한 정보만 골라 한 화면에 배치할 수 있도록 만들었습니다.

화면과 서버를 모두 직접 개발한 개인 프로젝트입니다. 서버 코드는 [milliUlsanServer](https://github.com/ghida5130/milliUlsanServer)에 있습니다.

<br />

## 주요 기능

### 1. 직접 구성하는 메인 화면

- **모듈 더하고 빼기**<br />
  날씨와 미세먼지, 달력, 시계, 축제 등의 모듈 중 필요한 것만 표시합니다.
- **설정 유지**<br />
  선택한 모듈과 테마를 저장해 다시 접속해도 그대로 보여 줍니다.
- **다크 모드**<br />
  밝은 화면과 어두운 화면 중에서 선택할 수 있습니다.

<br />

### 2. 울산 지역 정보

- **축제**<br />
  월별로 열리는 축제의 일정과 장소를 확인합니다.
- **병원**<br />
  구와 병원 종류를 선택하고 동네 이름으로 검색합니다.
- **문화시설과 영화관**<br />
  울산의 문화시설과 영화관 정보를 확인합니다.
- **날씨**<br />
  현재 날씨와 3일 동안의 예보를 확인합니다.

<img src="https://raw.githubusercontent.com/ghida5130/image-assets/refs/heads/main/comma/projects/milliulsan/milliulsan_3.webp" width="100%" alt="지역과 종류를 선택해 병원을 검색하는 화면" />

<br />

### 3. 태블릿과 모바일

화면 크기에 맞춰 모듈의 배치가 바뀝니다.

<div align="center">

<img src="https://raw.githubusercontent.com/ghida5130/image-assets/refs/heads/main/comma/projects/milliulsan/milliulsan_5.webp" height="480" alt="태블릿에서 본 메인 화면" />
&nbsp;&nbsp;
<img src="https://raw.githubusercontent.com/ghida5130/image-assets/refs/heads/main/comma/projects/milliulsan/milliulsan_6.webp" height="480" alt="모바일에서 본 메인 화면" />

</div>

<br />

## 사용 기술

### 화면

- **React, TypeScript**<br />
  버튼부터 페이지까지 단계별로 컴포넌트를 나누는 Atomic Design을 적용했습니다.
- **Recoil**<br />
  선택한 지역과 테마를 여러 화면에서 함께 사용하기 위해 적용했습니다.
- **React Query**<br />
  모듈마다 필요한 데이터를 요청하고 받아 온 데이터를 다시 사용합니다.
- **styled-components, Framer Motion**<br />
  테마별 스타일과 모듈을 더하고 뺄 때의 애니메이션에 사용했습니다.

### 서버

- **Express**<br />
  외부 API의 데이터를 화면에 필요한 형태로 바꿔 전달합니다.
- **node-cron**<br />
  3시간마다 날씨 예보를 가져와 저장합니다.

<br />

## 시스템 구조

화면에서 외부 API를 직접 호출하지 않고 서버를 거치도록 했습니다.

```mermaid
flowchart LR
    A[React 화면] --> B[Express 서버]
    B --> C[축제, 문화시설<br/>공공데이터 API]
    B --> D[현재 날씨<br/>OpenWeatherMap]
    B --> E[병원, 영화관<br/>CSV 데이터]
    B --> F[저장한 날씨 예보<br/>JSON 파일]
    G[기상청 API] -- 3시간마다 수집 --> F
```

<br />

## 문제 해결

- **화면에 다시 들어오면 12시부터 시작하는 시계**<br />
  시계가 화면에 들어올 때마다 현재 시각을 다시 계산하도록 구조를 바꿨습니다.
- **요청할 때마다 호출하던 날씨 예보 API**<br />
  갱신 주기에 맞춰 3시간마다 수집하고 저장한 데이터를 전달하도록 변경했습니다.
- **서로 다른 공공데이터 형식 맞추기**<br />
  XML과 CSV, JSON으로 제공되는 데이터를 서버에서 JSON으로 통일했습니다.

자세한 과정은 [문제 해결 기록](docs/problemSolving.md)에 정리했습니다.

<br />

## AI 활용

대부분의 기능은 AI 없이 직접 개발했으며 시계가 12시부터 시작하는 문제를 해결할 때 AI를 활용했습니다.

- **원인 찾기와 수정**<br />
  화면에 다시 들어온 시계가 현재 시각을 계산하지 않는 원인을 찾고 코드를 수정했습니다.
- **적용 방법 검토**<br />
  바늘이 12시에 잠깐 보이지 않도록 `useEffect` 대신 `useLayoutEffect`를 사용하는 이유를 확인했습니다.

<br />

## 실행 방법

지역 정보를 표시하려면 [milliUlsanServer](https://github.com/ghida5130/milliUlsanServer)를 함께 실행해야 합니다.

1. 저장소를 받고 패키지를 설치합니다.

   ```bash
   git clone https://github.com/ghida5130/milliUlsan.git
   cd milliUlsan
   npm install
   ```

2. 최상위 폴더에 `.env` 파일을 만들고 서버 주소를 입력합니다.

   ```dotenv
   REACT_APP_SERVER_URL=서버_주소
   ```

3. 개발 서버를 실행합니다.

   ```bash
   npm start
   ```

`http://localhost:3000`으로 접속합니다.

### 폴더 구조

```text
src/
├── api/                데이터 요청 함수
├── components/
│   ├── atoms/          버튼, 텍스트 등 가장 작은 단위
│   ├── molecules/      작은 컴포넌트를 묶은 단위
│   ├── organisms/      날씨, 달력 등 화면의 모듈
│   └── pages/          페이지
├── hooks/              공통 훅
├── recoil/             지역과 테마 상태
└── workers/            병원 검색에 사용하는 웹 워커
```
