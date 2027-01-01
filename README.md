# warframe-market-riven-msg
### [크롬 웹스토어 링크](https://chromewebstore.google.com/detail/warframe-market-riven-msg/kkakkbjbjcofhibiindenkmcdboedcbh?authuser=0&hl=ko)

워프레임 마켓 리벤 메시지를 `/w "${name}" Hi! I want to buy riven mod : "${item}" for ${price} platinum. (warframe.market)` 으로 가공한 요소를 추가해줍니다. 어느 언어권이라도 영문 메시지로 즉시 복사가 가능해집니다.

Adds an element containing a formatted Warframe Market Riven message:
`/w "${name}" Hi! I want to buy riven mod: "${item}" for ${price} platinum. (warframe.market)`
Allows users to instantly copy the message in English, regardless of their language settings.

### 1.3.2 update 
닉네임 공백시 대응을 위해 큰따옴표 처리를 추가했습니다.

Added double quotes to handle usernames containing spaces.

### 1.3.3 update
테넷/쿠바 무기 대응 추가

Tenet / Kuva weapon support added

### 1.4.0 update
경매 1개 확인 페이지, 경매 리스트 확인 페이지에서 복사 버튼 추가

버튼 스타일 원본과 최대한 일치하도록 변경

Add copy button to single auction and auction list view pages

update button styles to closely match the original

### 1.4.1 update
첫 진입시 제대로 마운트 되지 않는 문제를 해결했습니다

기존 `warframe.market/*/auction/*` 만 대상으로 하던 것에서 모든 `warframe.market` 페이지를 대상으로 잡도록 수정했습니다

Fixed an issue where the script failed to mount properly on initial load

Updated the target scope from `warframe.market/*/auction/*` to all `warframe.market` pages
