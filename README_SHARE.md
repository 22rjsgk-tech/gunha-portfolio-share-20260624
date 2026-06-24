# Portfolio Web Share

이 폴더는 원본 포트폴리오 파일을 건드리지 않고 복사해서 만든 공유용 정적 웹사이트입니다.

## 로컬 확인

현재 로컬 서버:

```text
http://127.0.0.1:4173/
```

## 친구에게 보낼 공개 링크 만들기

가장 빠른 방법은 정적 사이트 호스팅에 이 `portfolio_web_share` 폴더 전체를 업로드하는 것입니다.

- Netlify Drop: `portfolio_web_share` 폴더를 드래그해서 올리면 임시 공개 URL이 생성됩니다.
- GitHub Pages: 새 저장소를 만든 뒤 이 폴더 안의 파일을 루트에 올리고 Pages를 켜면 공개 URL이 생성됩니다.
- Vercel: 새 프로젝트로 이 폴더를 업로드하면 정적 사이트로 배포할 수 있습니다.

메인 파일은 `index.html`입니다.

## GitHub Pages 업데이트 흐름

이 폴더를 GitHub 저장소에 연결한 뒤에는 같은 저장소에 다시 push하면 공개 URL은 그대로 유지되고 내용만 업데이트됩니다.

```powershell
git add -A
git commit -m "Update portfolio"
git push
```

검색 노출을 줄이기 위해 `robots.txt`, `noindex` 메타 태그, `_headers`를 포함했습니다. GitHub Pages는 비밀번호 보호가 아니라 공개 URL 방식이므로, URL을 아는 사람은 볼 수 있습니다.
