# Blockchain — Đáp án 556 câu trắc nghiệm

Đáp án tham khảo theo đúng thứ tự câu hỏi gốc. 556 câu trắc nghiệm chỉ có câu hỏi, không có phương án A–D: ghi nội dung đáp án để nhận diện phương án đúng khi thi. Không tự bổ sung câu thiếu. Nguồn chính là đề cương và slide được cung cấp; với câu hỏi không có nội dung nguồn đủ chi tiết, lời giải sử dụng kiến thức kỹ thuật trong phạm vi câu hỏi hoặc ghi “chưa xác minh”. Đây không phải đáp án chính thức của giảng viên. Một số PDF là bản scan, mới đối chiếu được các trang trọng điểm, không phải toàn bộ slide.

## Mục lục

- Buổi 1: Ví blockchain, quản lý khóa, CEX và DEX (40 câu)
- Buổi 3: Mật mã ứng dụng cho Blockchain (50 câu)
- Buổi 4: Bitcoin chuyên sâu và đồng thuận (50 câu)
- Buổi 5: Ethereum Accounts, Gas & EVM (45 câu)
- Buổi 6: Solidity, Hardhat, ClassRegistry & TrustKeys (50 câu)
- Buổi 7: Smart Contract Programming II (50 câu)
- Buổi 8: An toàn hợp đồng thông minh (50 câu)
- Buổi 9: Full-stack DApp Development (50 câu)
- Buổi 10: DeFi, AMM, Lending, Stablecoin, Oracle & Staking (60 câu)
- Buổi 11: Scaling, Layer 2 & Zero-Knowledge (60 câu)
- Buổi 12: Applications & Token Economics (51 câu)

## Các câu cần kiểm tra lại tài liệu lab

Các câu được đánh dấu **[Cần đối chiếu]** trong phần đáp án: Buổi 1: 24; Buổi 4: 30; Buổi 5: 6, 10, 44; Buổi 6: 14, 18, 24, 30, 32, 33, 40, 48; Buổi 9: 47; Buổi 12: 39.

## Buổi 1. Ví blockchain, quản lý khóa, CEX và DEX

*Nguồn: Bộ câu hỏi Buổi 1; chapter01.pptx, chapter02.pptx; liên hệ nội dung các buổi sau. Không có slide thực hành riêng Buổi 1.*

**Câu 1. Ví blockchain thực chất lưu trữ gì?**

**Đáp án:** Các khóa mật mã (private key hoặc seed để dẫn xuất khóa); tài sản được ghi trên blockchain.

**Câu 2. Địa chỉ ví được hình thành theo trình tự nào?**

**Đáp án:** Private key → public key → địa chỉ (băm/mã hóa theo quy tắc của mạng).

**Câu 3. Điều gì cho phép chủ ví ký giao dịch?**

**Đáp án:** Private key, dùng để tạo chữ ký số hợp lệ.

**Câu 4. Địa chỉ ví tự giữ khóa có thể được tạo mà không cần ngân hàng cấp không? Vì sao?**

**Đáp án:** Có. Ví có thể sinh khóa và địa chỉ bằng thuật toán mật mã mà không cần bên cấp phép.

**Câu 5. Vì sao cùng một khóa có thể hiển thị cùng địa chỉ trên nhiều ứng dụng ví tương thích?**

**Đáp án:** Cùng private key và cùng thuật toán, mạng, quy tắc tạo địa chỉ thì cho cùng địa chỉ.

**Câu 6. Trong mô hình custodial trên CEX, ai thường giữ khóa bí mật?**

**Đáp án:** CEX giữ private key thay người dùng.

**Câu 7. BIP39, BIP32 và BIP44 lần lượt liên quan đến nội dung gì?**

**Đáp án:** BIP39: mnemonic và seed; BIP32: ví HD dẫn xuất khóa theo cây; BIP44: cấu trúc đường dẫn dẫn xuất.

**Câu 8. Cách sao lưu 12 từ khôi phục an toàn theo bài học là gì?**

**Đáp án:** Ghi 12 từ đúng thứ tự, cất ngoại tuyến ở nơi an toàn; không chụp ảnh, không lưu cloud hay chia sẻ.

**Câu 9. Điều gì có thể xảy ra nếu mất seed phrase và không còn khóa bí mật?**

**Đáp án:** Có thể mất quyền truy cập tài sản vĩnh viễn nếu không còn cách khôi phục khóa.

**Câu 10. Phân biệt self-custody và custodial.**

**Đáp án:** Self-custody: người dùng tự giữ khóa; custodial: bên thứ ba giữ khóa và quản lý giao dịch.

**Câu 11. Ba thông tin cơ bản để cấu hình mạng trong ví là gì?**

**Đáp án:** RPC URL, Chain ID và ký hiệu native coin (ngoài ra ví cần tên mạng).

**Câu 12. Chain ID của TrustKeys L1 TestNet trong slide là bao nhiêu?**

**Đáp án:** 11968 (Session 7, slide tài liệu tham khảo).

**Câu 13. RPC endpoint có chức năng gì?**

**Đáp án:** Cổng giao tiếp với node để đọc dữ liệu, gửi giao dịch đã ký và truy vấn trạng thái.

**Câu 14. TrustKeys L1 TestNet sử dụng cơ chế đồng thuận nào theo slide?**

**Đáp án:** Proof of Authority (PoA), Clique (theo câu hỏi Buổi 5).

**Câu 15. Coin TrustKeys testnet có giá trị tiền thật không?**

**Đáp án:** Không có giá trị tiền thật được bảo đảm; chỉ phục vụ thử nghiệm.

**Câu 16. Phân biệt native coin và token.**

**Đáp án:** Native coin là tài sản gốc của mạng, thường dùng trả gas; token do smart contract phát hành/quản lý.

**Câu 17. Gas là gì trong blockchain?**

**Đáp án:** Đơn vị đo lượng tài nguyên tính toán cần cho giao dịch/thực thi hợp đồng.

**Câu 18. Vì sao có USDT trong ví vẫn có thể không chuyển được USDT?**

**Đáp án:** Ví có thể thiếu native coin để trả gas, dù có đủ USDT.

**Câu 19. Smart contract là gì?**

**Đáp án:** Chương trình lưu trên blockchain, thực thi quy tắc khi được gọi.

**Câu 20. ERC-20 được dùng để chuẩn hóa loại token nào?**

**Đáp án:** Fungible token (token đồng nhất, thay thế được).

**Câu 21. NFT là viết tắt của cụm từ nào và có ý nghĩa gì?**

**Đáp án:** Non-Fungible Token: token không thể thay thế tương đương một cách tùy ý, có định danh riêng.

**Câu 22. Hai chuẩn NFT phổ biến được nhắc đến trong bài là gì?**

**Đáp án:** ERC-721 và ERC-1155.

**Câu 23. Sở hữu NFT tác phẩm nghệ thuật có tự động đồng nghĩa sở hữu bản quyền tác phẩm không?**

**Đáp án:** Không. NFT ghi nhận token; bản quyền phụ thuộc quyền pháp lý được chuyển giao.

**Câu 24. Nêu hai ứng dụng NFT được nhắc đến trong slide.**

**Đáp án:** **[Cần đối chiếu]** Chứng chỉ/văn bằng và vé sự kiện (ví dụ trong tài liệu Buổi 12; chưa có slide thực hành Buổi 1 riêng).

**Câu 25. NFT khác token ERC-20 đồng nhất ở điểm nào?**

**Đáp án:** ERC-20 có đơn vị đồng nhất; NFT có token ID/thuộc tính riêng.

**Câu 26. Airdrop là gì trong bối cảnh bài thực hành?**

**Đáp án:** Phân phối token miễn phí cho địa chỉ đáp ứng điều kiện, ví dụ token testnet dùng thực hành.

**Câu 27. Rút coin từ CEX về ví tự giữ khóa nghĩa là gì?**

**Đáp án:** CEX gửi tài sản on-chain đến địa chỉ ví do người dùng kiểm soát khóa.

**Câu 28. P2P trong hoạt động mua crypto có nghĩa là gì?**

**Đáp án:** Peer-to-peer: mua bán trực tiếp giữa các cá nhân, thường qua cơ chế hỗ trợ của sàn.

**Câu 29. Vì sao cần kiểm tra đúng mạng khi rút coin từ CEX?**

**Đáp án:** Để tài sản tới đúng blockchain và địa chỉ có thể truy cập; sai mạng có thể khó hoặc không thể khôi phục.

**Câu 30. Khác biệt chính giữa tài khoản CEX và ví self-custody khi chuyển tài sản là gì?**

**Đáp án:** CEX xử lý yêu cầu rút bằng khóa của sàn; self-custody tự ký và chịu trách nhiệm về giao dịch.

**Câu 31. DEX cho phép người dùng thực hiện giao dịch như thế nào?**

**Đáp án:** Swap token trực tiếp qua smart contract, không cần gửi tài sản cho sàn tập trung giữ hộ.

**Câu 32. Token approval trong DEX có ý nghĩa gì?**

**Đáp án:** Cho spender (ví dụ router DEX) quyền dùng transferFrom tối đa mức allowance được cấp.

**Câu 33. Nêu biện pháp an toàn khi cấp approval trên DEX.**

**Đáp án:** Kiểm tra spender, giới hạn allowance vừa đủ, thu hồi quyền không dùng.

**Câu 34. Nên làm gì khi ví nhận token lạ kèm đường dẫn nhận thưởng?**

**Đáp án:** Không bấm link hoặc tương tác; bỏ qua/ẩn token, không ký giao dịch hay nhập seed.

**Câu 35. Vì sao approval cũ vẫn là một rủi ro sau khi swap?**

**Đáp án:** Allowance có thể còn hiệu lực, cho spender tiếp tục rút token trong phạm vi quyền còn lại.

**Câu 36. Trước khi xác nhận gửi coin, cần kiểm tra thông tin nào?**

**Đáp án:** Địa chỉ người nhận, mạng, tài sản, số lượng và phí gas; kiểm tra toàn bộ địa chỉ.

**Câu 37. Vì sao nên gửi thử một lượng nhỏ trước giao dịch lớn?**

**Đáp án:** Giảm thiệt hại nếu địa chỉ/mạng sai và kiểm tra người nhận thực sự nhận được tài sản.

**Câu 38. Thông tin nào có thể chia sẻ để người khác gửi coin cho mình?**

**Đáp án:** Địa chỉ ví công khai (kèm đúng mạng); không chia sẻ private key hay seed phrase.

**Câu 39. Giao dịch đã xác nhận trên blockchain có thể hoàn tác như chuyển khoản ngân hàng thông thường không?**

**Đáp án:** Thông thường không; khi đã xác nhận không có cơ chế tự hủy như yêu cầu ngân hàng đảo giao dịch. Reorg vẫn có thể xảy ra trước finality.

**Câu 40. Nếu website yêu cầu 12 từ seed để xác minh airdrop, phải xử lý thế nào?**

**Đáp án:** Không nhập seed, thoát website và xác minh nguồn chính thức; đây là dấu hiệu lừa đảo.

## Buổi 3. Mật mã ứng dụng cho Blockchain

*Nguồn: Bộ câu hỏi Buổi 3; Session03.pdf (bản scan, không trích được lớp chữ); đáp án là kiến thức mật mã chuẩn theo phạm vi câu hỏi, không phải đáp án giảng viên đã công bố.*

**Câu 1. Giải thích tính tất định của hàm băm mật mã.**

**Đáp án:** Cùng đầu vào luôn cho cùng đầu ra hash.

**Câu 2. Trường prev-hash trong block dùng để làm gì?**

**Đáp án:** Lưu hash của block trước, liên kết block hiện tại với lịch sử.

**Câu 3. Nút cha trong Merkle Tree được tính từ hai nút con như thế nào?**

**Đáp án:** H(left || right), băm phép nối hash của hai nút con; Bitcoin dùng double-SHA256.

**Câu 4. Nêu quan hệ toán học giữa khóa riêng d và khóa công khai Q trong ECC.**

**Đáp án:** Q = d·G, với d là private key, G là điểm sinh, Q là public key.

**Câu 5. Chữ ký ECDSA gồm những thành phần nào?**

**Đáp án:** Cặp (r, s); một số định dạng Ethereum có thêm thông tin recovery v.

**Câu 6. Điều gì xảy ra nếu dùng lại nonce k khi ký hai thông điệp bằng ECDSA?**

**Đáp án:** Có thể suy ra nonce k và private key d từ hai chữ ký; khóa bị lộ.

**Câu 7. Chữ ký Schnorr có lợi thế nào đối với Taproot?**

**Đáp án:** Tính tuyến tính hỗ trợ tổng hợp khóa/chữ ký, multisig gọn và riêng tư hơn khi dùng giao thức thích hợp.

**Câu 8. Entropy 128 bit trong BIP39 tương ứng với mnemonic bao nhiêu từ?**

**Đáp án:** 12 từ.

**Câu 9. BIP32 sử dụng cơ chế nào để dẫn xuất khóa trong ví HD?**

**Đáp án:** Dẫn xuất khóa phân cấp (HD) từ khóa cha và chain code bằng HMAC-SHA512.

**Câu 10. Mô tả cách tạo địa chỉ Ethereum EOA từ khóa công khai.**

**Đáp án:** Băm Keccak-256 của public key không nén (64 byte tọa độ, bỏ 0x04), lấy 20 byte cuối, thêm 0x.

**Câu 11. Kháng tiền ảnh (preimage resistance) là gì?**

**Đáp án:** Cho h = H(m), rất khó tìm m thỏa H(m) = h.

**Câu 12. Điều gì xảy ra với liên kết block nếu dữ liệu của block k bị sửa?**

**Đáp án:** Hash block k thay đổi; prev-hash ở block k+1 không còn khớp, kéo theo chuỗi sau phải được tính lại.

**Câu 13. Bitcoin xử lý nút lẻ cuối cùng ở một tầng Merkle như thế nào?**

**Đáp án:** Nhân đôi nút cuối rồi băm cặp với chính nó.

**Câu 14. Bài toán toán học nào khiến việc tìm d từ Q = d·G trở nên khó?**

**Đáp án:** Elliptic Curve Discrete Logarithm Problem (ECDLP).

**Câu 15. Để xác minh chữ ký ECDSA cần những dữ liệu nào?**

**Đáp án:** Thông điệp hoặc hash của nó, chữ ký (r,s), public key Q và tham số đường cong.

**Câu 16. RFC 6979 đề xuất cách tạo nonce k như thế nào?**

**Đáp án:** Sinh k tất định từ private key và hash thông điệp bằng HMAC theo RFC 6979.

**Câu 17. Điểm mạnh của chữ ký BLS trong hệ thống validator là gì?**

**Đáp án:** Cho phép tổng hợp nhiều chữ ký thành một chữ ký gọn, tiết kiệm dữ liệu/xác minh cho validator.

**Câu 18. Entropy 256 bit trong BIP39 tương ứng mnemonic bao nhiêu từ?**

**Đáp án:** 24 từ.

**Câu 19. xpub trong ví HD có thể được sử dụng cho mục đích gì?**

**Đáp án:** Dẫn xuất public key/địa chỉ con normal và theo dõi ví watch-only mà không cần private key.

**Câu 20. EIP-55 sử dụng chữ hoa/chữ thường trong địa chỉ Ethereum để làm gì?**

**Đáp án:** Checksum phát hiện lỗi gõ địa chỉ dựa trên Keccak-256 của địa chỉ hex chữ thường.

**Câu 21. Phân biệt kháng tiền ảnh thứ hai với kháng va chạm của hàm băm.**

**Đáp án:** Kháng tiền ảnh thứ hai: biết m, khó tìm m' khác có cùng hash. Kháng va chạm: khó tìm bất kỳ cặp m, m' khác nhau có cùng hash.

**Câu 22. Hashing và đồng thuận PoW đóng góp khác nhau thế nào vào bảo vệ lịch sử blockchain?**

**Đáp án:** Hash giúp phát hiện sửa đổi; PoW làm việc viết lại lịch sử tốn công tính toán và phải vượt chuỗi tích lũy work hợp lệ.

**Câu 23. Cần bao nhiêu sibling hash để chứng minh một lá thuộc Merkle Tree có 8 lá? Vì sao?**

**Đáp án:** 3 sibling hash, vì log2(8)=3.

**Câu 24. Bitcoin và Ethereum EOA dùng đường cong elliptic nào?**

**Đáp án:** secp256k1.

**Câu 25. Viết và giải thích công thức tính thành phần s trong chữ ký ECDSA.**

**Đáp án:** s = k⁻¹(z + r·d) mod n; z là hash thông điệp, d khóa riêng, n bậc nhóm, k nonce bí mật.

**Câu 26. Nếu cùng khóa riêng và thông điệp được ký hai lần theo RFC 6979, kết quả chữ ký thế nào?**

**Đáp án:** Cùng k tất định và cùng chữ ký (nếu cùng thuật toán/chuẩn hóa).

**Câu 27. Nêu đặc tính nổi bật của EdDSA được đề cập trong bài học.**

**Đáp án:** Nonce tất định, hiệu suất tốt và giảm phụ thuộc RNG khi ký (ví dụ Ed25519).

**Câu 28. Danh sách từ chuẩn BIP39 có bao nhiêu từ? Mỗi chỉ số từ dùng bao nhiêu bit?**

**Đáp án:** 2.048 từ; 11 bit mỗi chỉ số.

**Câu 29. Hardened derivation khác normal derivation ở điểm nào khi chỉ có xpub cha?**

**Đáp án:** Normal: xpub cha dẫn xuất public key con; hardened cần private key cha, không dẫn xuất được chỉ từ xpub.

**Câu 30. Địa chỉ Bitcoin bắt đầu bằng bc1p thuộc loại nào?**

**Đáp án:** Taproot P2TR (SegWit v1, Bech32m).

**Câu 31. Với hàm băm 256 bit, độ phức tạp tìm va chạm xấp xỉ bao nhiêu? Giải thích theo birthday bound.**

**Đáp án:** Khoảng 2^128 phép thử theo birthday bound, vì xác suất va chạm tăng theo bình phương số mẫu.

**Câu 32. Trong Proof of Work, thợ đào tìm nonce để hash của block thỏa điều kiện gì?**

**Đáp án:** Hash block header phải nhỏ hơn hoặc bằng target.

**Câu 33. Merkle Proof cho 1.024 giao dịch cần khoảng bao nhiêu sibling hash?**

**Đáp án:** 10 sibling hash, log2(1024)=10.

**Câu 34. Viết phương trình đường cong secp256k1.**

**Đáp án:** y² = x³ + 7 (mod p), p = 2^256 − 2^32 − 977.

**Câu 35. Quy tắc low-s trong ECDSA của Ethereum nhằm giải quyết vấn đề gì?**

**Đáp án:** Giảm signature malleability bằng cách yêu cầu s ở nửa dưới của miền giá trị (s ≤ n/2) với chữ ký giao dịch.

**Câu 36. Thành phần v trong chữ ký Ethereum (v,r,s) hỗ trợ công việc gì?**

**Đáp án:** Hỗ trợ khôi phục public key/địa chỉ người ký; v còn mã hóa chain ID ở giao dịch legacy EIP-155.

**Câu 37. Chữ ký số trong giao dịch blockchain chứng minh điều gì?**

**Đáp án:** Chứng minh người kiểm soát khóa riêng đã ủy quyền thông điệp và dữ liệu ký không bị sửa; không tự chứng minh danh tính pháp lý.

**Câu 38. BIP39 dùng cơ chế nào để tạo seed từ mnemonic và passphrase?**

**Đáp án:** PBKDF2-HMAC-SHA512, 2.048 vòng, password là mnemonic, salt là “mnemonic” + passphrase (chuẩn hóa NFKD).

**Câu 39. Vì sao lộ một khóa riêng con cùng xpub cha có thể nguy hiểm trong normal derivation?**

**Đáp án:** Với normal derivation, biết xpub cha tính được offset; khóa riêng con trừ offset suy ra khóa riêng cha.

**Câu 40. Địa chỉ Bitcoin bắt đầu bằng bc1q thường tương ứng với loại địa chỉ nào?**

**Đáp án:** Native SegWit v0 (P2WPKH hoặc P2WSH), Bech32.

**Câu 41. Hiệu ứng avalanche của hàm băm là gì?**

**Đáp án:** Thay đổi rất nhỏ đầu vào làm đầu ra thay đổi mạnh, gần một nửa bit với hash lý tưởng.

**Câu 42. Vì sao tính kháng va chạm quan trọng đối với txid?**

**Đáp án:** Tránh hai giao dịch khác nhau có cùng định danh, bảo vệ liên kết và tính toàn vẹn dữ liệu.

**Câu 43. Merkle Proof hỗ trợ ví SPV xác minh giao dịch như thế nào?**

**Đáp án:** Ví SPV dùng txid, sibling hashes và block header/Merkle root để chứng minh giao dịch nằm trong block mà không tải toàn bộ block.

**Câu 44. Đường cong BLS12-381 được sử dụng vào mục đích nào trong Ethereum PoS?**

**Đáp án:** Đường cong dùng cho chữ ký BLS của validator Ethereum PoS và tổng hợp attestation.

**Câu 45. Điều kiện cuối cùng để chấp nhận chữ ký khi xác minh ECDSA là gì?**

**Đáp án:** Kiểm tra r,s hợp lệ; tính R = (z·s⁻¹)G + (r·s⁻¹)Q; chấp nhận khi R khác điểm vô cực và x(R) mod n = r.

**Câu 46. Hàm ecrecover trong Ethereum dùng để làm gì?**

**Đáp án:** Khôi phục địa chỉ Ethereum của người ký từ hash và chữ ký (v,r,s).

**Câu 47. Trong meta-transaction kiểu gasless UX, ai có thể trả gas và ai ký ủy quyền?**

**Đáp án:** Người dùng ký thông điệp ủy quyền; relayer gửi giao dịch và trả gas (có thể được tài trợ/bù phí).

**Câu 48. Seed sinh ra theo BIP39 có độ dài bao nhiêu bit?**

**Đáp án:** 512 bit (64 byte).

**Câu 49. Giải thích ý nghĩa đường dẫn BIP44 m/44'/60'/0'/0/0.**

**Đáp án:** m: master; 44': purpose BIP44; 60': Ethereum; 0': account đầu; 0: external chain; 0: địa chỉ đầu.

**Câu 50. Làm thế nào để hạn chế tấn công address poisoning khi chuyển tài sản?**

**Đáp án:** Dùng address book/QR đáng tin cậy; kiểm tra toàn bộ địa chỉ, không sao chép tùy tiện từ lịch sử giao dịch, gửi thử lượng nhỏ.

## Buổi 4. Bitcoin chuyên sâu và đồng thuận

*Nguồn: Bộ câu hỏi Buổi 4; slide w4.pdf (bản scan, đối chiếu được một số trang, đặc biệt slide 28 về finality). Các yêu cầu Lab 4.x không có phiếu lab.*

**Câu 1. Mô hình UTXO biểu diễn trạng thái Bitcoin như thế nào?**

**Đáp án:** Trạng thái là tập các đầu ra giao dịch chưa được chi tiêu (UTXO), mỗi UTXO có giá trị và điều kiện khóa.

**Câu 2. Vì sao Bitcoin Script không hỗ trợ vòng lặp tùy ý?**

**Đáp án:** Để việc thực thi có giới hạn, dễ dự đoán, giảm nguy cơ vòng lặp vô hạn và DoS.

**Câu 3. SegWit giải quyết transaction malleability bằng cách nào?**

**Đáp án:** Tách witness (chữ ký/dữ liệu mở khóa) khỏi phần tính txid, hạn chế thay đổi txid do sửa witness.

**Câu 4. Tính phí giao dịch 141 vB với mức 10 sat/vB.**

**Đáp án:** 141 × 10 = 1.410 satoshi (0,00001410 BTC).

**Câu 5. Block header Bitcoin dài bao nhiêu byte và gồm những trường nào?**

**Đáp án:** 80 byte: version (4), previous block hash (32), Merkle root (32), timestamp (4), nBits (4), nonce (4).

**Câu 6. Trợ cấp block Bitcoin sau halving tháng 4/2024 là bao nhiêu?**

**Đáp án:** 3,125 BTC/block, chưa tính phí giao dịch.

**Câu 7. Nakamoto consensus chọn chuỗi hợp lệ theo nguyên tắc nào?**

**Đáp án:** Chuỗi hợp lệ có tổng Proof of Work tích lũy lớn nhất (chainwork), không chỉ nhiều block nhất.

**Câu 8. Kẻ tấn công chiếm đa số hashrate có thể thực hiện double-spend như thế nào?**

**Đáp án:** Kẻ tấn công có thể tạo nhánh thay thế chứa giao dịch xung đột do chính mình ký; khi nhánh có chainwork lớn hơn, giao dịch trước có thể bị đảo ngược.

**Câu 9. PBFT cần ít nhất bao nhiêu node để chịu được f node Byzantine?**

**Đáp án:** N ≥ 3f + 1.

**Câu 10. Lightning Network cập nhật các khoản thanh toán thường xuyên bằng cơ chế nào?**

**Đáp án:** Payment channel: các bên trao đổi commitment transaction đã ký ngoài chuỗi, chỉ mở/đóng hoặc xử lý tranh chấp trên chuỗi.

**Câu 11. Alice có một UTXO trị giá 0,8 BTC. Alice gửi cho Bob 0,5 BTC và trả phí giao dịch 0,0001 BTC. Hãy tính số BTC còn lại được chuyển về địa chỉ ví của Alice.**

**Đáp án:** 0,8 − 0,5 − 0,0001 = 0,2999 BTC tiền thối.

**Câu 12. Để chi tiêu một output P2PKH, người dùng phải cung cấp những gì?**

**Đáp án:** Chữ ký hợp lệ và public key khớp public-key hash trong locking script.

**Câu 13. Nêu công thức tính trọng lượng giao dịch SegWit.**

**Đáp án:** Weight = 4 × stripped size + witness size = 3 × stripped size + total size; vsize = ceil(weight/4).

**Câu 14. Phí Bitcoin theo sat/vB được xác định bởi những yếu tố nào?**

**Đáp án:** Mức cạnh tranh blockspace/mempool và mức ưu tiên xác nhận; tổng phí = feerate × vsize.

**Câu 15. Nêu điều kiện PoW đối với double-SHA256 của block header.**

**Đáp án:** SHA256(SHA256(header)) được diễn giải thành số nguyên ≤ target.

**Câu 16. Bitcoin halving diễn ra sau khoảng bao nhiêu block?**

**Đáp án:** 210.000 block (khoảng 4 năm).

**Câu 17. Vì sao Bitcoin có thể xuất hiện fork tự nhiên?**

**Đáp án:** Hai miner có thể đào được block hợp lệ gần đồng thời, node nhận theo thứ tự khác nhau; chuỗi phân nhánh tạm thời.

**Câu 18. Vì sao nắm 51% hashrate không cho phép tiêu UTXO người khác?**

**Đáp án:** Vẫn cần chữ ký hợp lệ thỏa điều kiện khóa UTXO; hashrate không cấp private key của người khác.

**Câu 19. So sánh finality của BFT và Nakamoto consensus.**

**Đáp án:** BFT: finality xác định khi đủ quorum và điều kiện an toàn. Nakamoto: finality xác suất, tăng theo số xác nhận.

**Câu 20. HTLC hỗ trợ thanh toán nhiều chặng trong Lightning như thế nào?**

**Đáp án:** Hashlock và timelock liên kết thanh toán nhiều chặng: cùng bí mật để hoàn tất, timeout cho phép hoàn tiền nếu không thành công.

**Câu 21. Outpoint trong Bitcoin gồm những trường dữ liệu nào?**

**Đáp án:** Txid của giao dịch trước và chỉ số output (vout).

**Câu 22. P2SH khóa output dựa trên giá trị gì?**

**Đáp án:** Hash của redeem script (HASH160).

**Câu 23. Địa chỉ Taproot P2TR thường có tiền tố nào?**

**Đáp án:** bc1p (mainnet).

**Câu 24. Mempool trong Bitcoin là gì?**

**Đáp án:** Tập giao dịch hợp lệ chưa xác nhận mà một node đang lưu; mempool có thể khác nhau giữa node.

**Câu 25. Bitcoin điều chỉnh độ khó sau bao nhiêu block?**

**Đáp án:** 2.016 block (mục tiêu khoảng 2 tuần).

**Câu 26. Tăng hashrate toàn mạng có làm tăng lượng BTC phát hành dài hạn không? Vì sao?**

**Đáp án:** Không làm tăng tốc phát hành dài hạn theo tỷ lệ hashrate: difficulty điều chỉnh để duy trì trung bình 10 phút/block; trợ cấp theo chiều cao block.

**Câu 27. Finality xác suất trong Bitcoin có nghĩa là gì?**

**Đáp án:** Giao dịch càng có nhiều block nối sau thì xác suất bị đảo ngược càng thấp, không có mốc tuyệt đối bất biến.

**Câu 28. Selfish mining là chiến thuật gì?**

**Đáp án:** Miner giữ kín block đã đào và công bố có chiến lược để giành lợi thế doanh thu, thay vì công bố ngay.

**Câu 29. Trình bày thứ tự các vòng biểu quyết trong Tendermint.**

**Đáp án:** Propose → Prevote → Precommit → Commit khi đủ >2/3 voting power (nếu không đủ, chuyển round).

**Câu 30. Trong Lab 4.1, nêu các bước xác minh PoW của block 840.000.**

**Đáp án:** **[Cần đối chiếu]** Lấy header 80 byte của block 840.000; tính double-SHA256, giải mã nBits thành target; diễn giải byte đúng thứ tự và kiểm tra hash ≤ target. Chi tiết dữ liệu lab chưa có.

**Câu 31. Giao dịch coinbase có đặc điểm và chức năng gì?**

**Đáp án:** Giao dịch đầu tiên trong block, input đặc biệt không tiêu UTXO trước; tạo output trả trợ cấp block và tổng phí cho miner.

**Câu 32. P2SH hỗ trợ multisig 2-trên-3 như thế nào?**

**Đáp án:** Locking script chứa hash redeem script; khi chi tiêu cung cấp redeem script 2-of-3 và 2 chữ ký hợp lệ.

**Câu 33. Trong Taproot/MAST, chi tiêu theo script path cần tiết lộ dữ liệu gì?**

**Đáp án:** Script được chọn, witness đáp ứng script, control block chứa internal key và Merkle path cần thiết để xác minh cam kết.

**Câu 34. RBF giúp xử lý giao dịch Bitcoin phí thấp bị kẹt như thế nào?**

**Đáp án:** Replace-by-Fee: thay giao dịch chưa xác nhận bằng giao dịch xung đột có phí cao hơn theo chính sách node/mempool.

**Câu 35. Nếu 2.016 block được đào chậm hơn dự kiến, target và độ khó thay đổi thế nào?**

**Đáp án:** Target tăng (hash dễ đạt hơn); difficulty giảm.

**Câu 36. Share trong mining pool là gì và dùng để làm gì?**

**Đáp án:** Hash đạt target dễ hơn target mạng; pool dùng share để đo đóng góp và phân phối thưởng.

**Câu 37. Theo quy ước của slide, khoản nạp giá trị cao thường chờ bao nhiêu xác nhận?**

**Đáp án:** 6 xác nhận (khoảng 1 giờ), theo slide Buổi 4, số 28.

**Câu 38. Vì sao việc đảo ngược lịch sử Bitcoin sâu rất tốn kém?**

**Đáp án:** Phải làm lại PoW từ block bị thay đổi và đuổi/vượt chainwork của chuỗi trung thực đang tiếp tục tăng.

**Câu 39. Trong mạng BFT có 100 validator và 35 offline, vì sao finality có thể dừng?**

**Đáp án:** 65/100 online, không đạt >2/3 voting power nếu trọng số bằng nhau; thiếu quorum nên dừng finality.

**Câu 40. Trong Lab 4.2, tính phí Bitcoin từ tổng input và output như thế nào?**

**Đáp án:** Fee = tổng giá trị input − tổng giá trị output.

**Câu 41. Vì sao output coinbase phải chờ 100 block mới được chi tiêu?**

**Đáp án:** Coinbase maturity 100 block giúp hạn chế chi tiêu phần thưởng có thể biến mất khi block bị reorg.

**Câu 42. Điều kiện kết thúc hợp lệ của Bitcoin Script là gì?**

**Đáp án:** Thực thi không lỗi, stack cuối có giá trị true (và các điều kiện script/consensus tương ứng được thỏa).

**Câu 43. BIP-340 trong Taproot chuẩn hóa loại chữ ký nào?**

**Đáp án:** Schnorr signatures trên secp256k1.

**Câu 44. CPFP giúp giao dịch cha phí thấp được xác nhận như thế nào?**

**Đáp án:** Child Pays For Parent: tạo giao dịch con phí cao chi tiêu output của giao dịch cha; miner xét tổng feerate của package.

**Câu 45. Khi hết không gian nonce 32-bit, thợ đào mở rộng không gian tìm kiếm ra sao?**

**Đáp án:** Thay đổi extraNonce trong coinbase làm Merkle root đổi; có thể điều chỉnh timestamp hoặc version bits theo quy tắc.

**Câu 46. Stratum V2 có thể giảm áp lực tập trung mining pool bằng cách nào?**

**Đáp án:** Cho miner tham gia chọn template/giao dịch (job negotiation), giảm quyền kiểm soát tập trung của pool.

**Câu 47. Bitcoin chống tấn công Sybil chủ yếu bằng cơ chế gì?**

**Đáp án:** PoW gắn quyền ảnh hưởng với công việc tính toán/chi phí tài nguyên, không phải số lượng danh tính node.

**Câu 48. Giải thích quan điểm an ninh kinh tế của PoW.**

**Đáp án:** Tấn công đòi chi phí máy móc, điện, cơ hội mất phần thưởng; bảo mật dựa vào chi phí tấn công so với lợi ích.

**Câu 49. PBFT khác PoW Nakamoto về validator và chi phí thông điệp ra sao?**

**Đáp án:** PBFT dùng tập validator được nhận diện, quorum, truyền thông thường O(n²); PoW mở cho miner, cạnh tranh bằng hash và truyền block, không cần biểu quyết toàn bộ validator.

**Câu 50. Trong Lab 4.3, cần lưu ý gì khi dựng Merkle root từ txid Bitcoin?**

**Đáp án:** Đảo byte txid hiển thị sang dạng nội bộ nếu cần, nối theo thứ tự giao dịch, double-SHA256 từng cặp; nhân đôi nút lẻ, đảo byte root khi so với hex hiển thị.

## Buổi 5. Ethereum Accounts, Gas & EVM

*Nguồn: Bộ câu hỏi Buổi 5; slide w5.pdf (slide 15–16 về EIP-1559), slide w6.pdf (slide 35 về TrustKeys). Thiếu phiếu Lab 5.x.*

**Câu 1. Chain ID của TrustKeys L1 TestNet là bao nhiêu?**

**Đáp án:** 11968 (Session 7, phần tài liệu tham khảo).

**Câu 2. Khi thêm mạng TrustKeys vào MetaMask, thông tin nào của tài khoản không thay đổi?**

**Đáp án:** Private key/public key và địa chỉ EOA không đổi khi chuyển mạng EVM; balance, nonce và state phụ thuộc mạng.

**Câu 3. Chain ID trong EIP-155 giúp bảo vệ giao dịch có chữ ký như thế nào?**

**Đáp án:** Đưa chain ID vào dữ liệu ký để chống replay giữa các chain có ID khác nhau.

**Câu 4. RPC URL của TrustKeys L1 TestNet trong lab là gì?**

**Đáp án:** https://l1testnet.trustkeys.network (slide Buổi 6, số 35).

**Câu 5. Đường dẫn dẫn xuất BIP44 của ví Ethereum được nêu trong lab là gì?**

**Đáp án:** m/44'/60'/0'/0/0 (đường dẫn Ethereum phổ biến; xem BIP44 ở Buổi 3).

**Câu 6. Lệnh cài đặt thư viện Python dùng trong Lab 5.2 là gì?**

**Đáp án:** **[Cần đối chiếu]** Lệnh thường dùng: pip install web3 (chưa xác minh phiên bản/gói bổ sung của phiếu Lab 5.2).

**Câu 7. Lệnh web3.py nào đọc block mới nhất?**

**Đáp án:** w3.eth.get_block('latest').

**Câu 8. Phương thức RPC nào đọc số dư tài khoản?**

**Đáp án:** eth_getBalance (web3.py: w3.eth.get_balance(address)).

**Câu 9. TrustKeys PoA clique cần middleware nào để tránh ExtraDataLengthError?**

**Đáp án:** ExtraDataToPOAMiddleware (web3.py v7) hoặc geth_poa_middleware (v6); inject ở layer=0. Phiếu lab không có để xác minh tên phiên bản.

**Câu 10. Theo phiếu lab, extraData của TrustKeys clique dài bao nhiêu byte?**

**Đáp án:** **[Cần đối chiếu]** 97 byte ở block Clique thông thường (32 byte vanity + 65 byte seal); checkpoint có thể dài hơn. Giá trị quan sát cụ thể trong phiếu lab chưa xác minh.

**Câu 11. Base fee thay đổi dựa trên yếu tố nào?**

**Đáp án:** Tỷ lệ gas đã dùng của block trước so với gas target; trên target tăng, dưới target giảm.

**Câu 12. Gas target và gas cap được nêu trong lab lần lượt là bao nhiêu?**

**Đáp án:** Gas target 15 triệu gas/block; gas cap 30 triệu gas/block (slide Buổi 5, số 15).

**Câu 13. Giới hạn thay đổi base fee mỗi block trong ví dụ EIP-1559 là bao nhiêu?**

**Đáp án:** Tối đa khoảng ±12,5% mỗi block trong cơ chế EIP-1559 chuẩn (có sai khác làm tròn).

**Câu 14. Vì sao base fee quan sát trên TrustKeys rất thấp?**

**Đáp án:** Testnet ít nhu cầu, gasUsed thường dưới target nên base fee giảm.

**Câu 15. Base fee được xử lý thế nào khi giao dịch trả phí?**

**Đáp án:** Bị đốt (burn) theo EIP-1559.

**Câu 16. Nếu eth_feeHistory truy vấn N block, baseFeePerGas có bao nhiêu phần tử?**

**Đáp án:** N+1.

**Câu 17. Với N block, gasUsedRatio có bao nhiêu phần tử?**

**Đáp án:** N.

**Câu 18. Phần tử bổ sung cuối baseFeePerGas trong eth_feeHistory là gì?**

**Đáp án:** Base fee dự kiến của block kế tiếp.

**Câu 19. fee_history(20, "latest", [10,50,90]) yêu cầu dữ liệu gì?**

**Đáp án:** Lịch sử 20 block đến latest, gồm base fee, gasUsedRatio và reward ở các percentile 10, 50, 90.

**Câu 20. gasUsedRatio phản ánh tỷ lệ gì?**

**Đáp án:** Gas used / gas limit của block.

**Câu 21. Giao dịch Ethereum type-2 sử dụng cơ chế phí nào?**

**Đáp án:** EIP-1559 (maxFeePerGas và maxPriorityFeePerGas).

**Câu 22. Công thức effectiveGasPrice theo lab là gì?**

**Đáp án:** effectiveGasPrice = min(maxFeePerGas, baseFeePerGas + maxPriorityFeePerGas).

**Câu 23. Nếu tăng maxFee nhưng priority fee giữ nguyên và trần phí đã đủ cao, effectiveGasPrice thay đổi thế nào?**

**Đáp án:** Không đổi nếu trần phí vẫn không ràng buộc.

**Câu 24. Trường nào trong receipt cho biết effectiveGasPrice thực tế?**

**Đáp án:** effectiveGasPrice.

**Câu 25. maxFeePerGas trong type-2 có nghĩa là gì?**

**Đáp án:** Trần tổng phí tối đa trên mỗi đơn vị gas mà người gửi chấp nhận.

**Câu 26. Công thức tính tổng phí đã trả từ receipt là gì?**

**Đáp án:** Total fee = gasUsed × effectiveGasPrice.

**Câu 27. Công thức phí bị đốt là gì?**

**Đáp án:** Burned = gasUsed × baseFeePerGas.

**Câu 28. Công thức tip trả proposer là gì?**

**Đáp án:** Tip = gasUsed × (effectiveGasPrice − baseFeePerGas).

**Câu 29. Đẳng thức kiểm tra phân rã phí trong Lab 5.3 là gì?**

**Đáp án:** Total fee = burned + tip.

**Câu 30. Nếu gasUsed = 21.000 và baseFee = 8 wei, burned bằng bao nhiêu?**

**Đáp án:** 21.000 × 8 = 168.000 wei.

**Câu 31. Chuyển native coin đơn giản giữa hai EOA trong ví dụ sử dụng bao nhiêu gas?**

**Đáp án:** 21.000 gas (chuyển native coin đơn giản đến EOA, không data).

**Câu 32. Vì sao giao dịch thất bại vẫn có thể tốn gas?**

**Đáp án:** Node vẫn tiêu tốn tài nguyên thực thi cho đến lúc lỗi; state bị revert nhưng gas đã dùng vẫn bị tính.

**Câu 33. Lệnh web3.py nào đọc receipt theo transaction hash?**

**Đáp án:** w3.eth.get_transaction_receipt(tx_hash).

**Câu 34. Trường nào trong receipt cho biết gas thực tế đã tiêu thụ?**

**Đáp án:** gasUsed.

**Câu 35. Trường nào trong receipt cho biết block chứa giao dịch?**

**Đáp án:** blockNumber (hoặc blockHash để định danh block).

**Câu 36. Function selector của hàm Solidity thường dài bao nhiêu?**

**Đáp án:** 4 byte (8 chữ số hex).

**Câu 37. Selector của transfer(address,uint256) là gì?**

**Đáp án:** 0xa9059cbb.

**Câu 38. Function selector được tạo như thế nào?**

**Đáp án:** 4 byte đầu của Keccak-256 trên chữ ký hàm dạng canonical, ví dụ transfer(address,uint256).

**Câu 39. EVM dispatcher sử dụng selector để làm gì?**

**Đáp án:** Đọc selector trong calldata để điều hướng tới mã của hàm tương ứng.

**Câu 40. Vì sao Etherscan cần ABI để giải mã tham số input?**

**Đáp án:** ABI cho biết tên hàm, kiểu và bố cục tham số, giúp decode calldata đúng cách.

**Câu 41. Vì sao Lab 5.4 dùng Sepolia Etherscan thay vì explorer TrustKeys?**

**Đáp án:** TrustKeys không có public explorer theo ngữ cảnh bài học, Sepolia Etherscan hỗ trợ kiểm tra input và log.

**Câu 42. Trên Etherscan, mục nào hiển thị các sự kiện đã phát?**

**Đáp án:** Logs (event logs).

**Câu 43. Chữ ký sự kiện ERC-20 mẫu trong lab là gì?**

**Đáp án:** Transfer(address,address,uint256).

**Câu 44. Lab 5.4 yêu cầu chụp hai ảnh màn hình nào?**

**Đáp án:** **[Cần đối chiếu]** Thông thường là ảnh input data đã decode và ảnh Logs/Transfer event; yêu cầu chính xác của phiếu Lab 5.4 chưa xác minh.

**Câu 45. Để phân tích selector và tham số trên Etherscan, dùng thao tác nào?**

**Đáp án:** Mở transaction → Input Data → Decode Input Data (khi ABI khả dụng), xem selector và các đối số.

## Buổi 6. Solidity, Hardhat, ClassRegistry & TrustKeys

*Nguồn: Bộ câu hỏi Buổi 6; slide w6.pdf (slide 27–37 về Remix, Hardhat, test, cấu hình và triển khai). Thiếu phiếu Lab 06.*

**Câu 1. Phiên bản Node.js tối thiểu theo phiếu Lab 06 là gì?**

**Đáp án:** Node.js ≥ 18 (slide Buổi 6, số 28).

**Câu 2. Test mẫu chạy bằng npx hardhat test mặc định trên môi trường nào?**

**Đáp án:** Mạng Hardhat mô phỏng cục bộ (in-process), không cần kết nối testnet.

**Câu 3. Điều kiện nào khiến register revert với EmptyName()?**

**Đáp án:** Tên rỗng, thường kiểm tra bytes(name).length == 0.

**Câu 4. Ai được phép gọi deregister(address who)?**

**Đáp án:** Chỉ owner (hoặc vai trò được cấp quyền theo thiết kế).

**Câu 5. Kiểu dữ liệu nào lưu tên theo địa chỉ?**

**Đáp án:** mapping(address => string).

**Câu 6. Phiếu yêu cầu kiểm thử sự kiện Registered bằng cách nào?**

**Đáp án:** await expect(registry.connect(alice).register("Alice")).to.emit(registry,"Registered").withArgs(alice.address,"Alice") (slide 32).

**Câu 7. Chain ID TrustKeys testnet trong phiếu là bao nhiêu?**

**Đáp án:** 11968.

**Câu 8. Lệnh triển khai hợp đồng lên TrustKeys là gì?**

**Đáp án:** npx hardhat run scripts/deploy.js --network trustkeys (slide 36).

**Câu 9. Vì TrustKeys không có public explorer theo phiếu, công cụ nào được dùng để đọc trạng thái?**

**Đáp án:** Hardhat console/ethers kết nối RPC để gọi getter và đọc log.

**Câu 10. Nếu cài Hardhat cục bộ thất bại, phiếu gợi ý công cụ dự phòng nào?**

**Đáp án:** Remix IDE kết hợp MetaMask (Injected Provider).

**Câu 11. Trình bày lệnh tạo package.json mặc định?**

**Đáp án:** npm init -y.

**Câu 12. Việc chạy test trên mạng Hardhat cục bộ có yêu cầu nạp TKC thật không?**

**Đáp án:** Không; mạng mô phỏng cấp số dư test ảo.

**Câu 13. Địa chỉ đăng ký lần thứ hai sẽ gặp lỗi gì?**

**Đáp án:** AlreadyRegistered().

**Câu 14. Một tài khoản không phải owner gọi deregister sẽ gặp lỗi nào?**

**Đáp án:** **[Cần đối chiếu]** Lỗi phân quyền (ví dụ NotOwner() hoặc OwnableUnauthorizedAccount(address) tùy mã; tên chính xác chưa xác minh).

**Câu 15. Vì sao cần address[] bên cạnh mapping?**

**Đáp án:** Mapping không tự liệt kê key; address[] dùng để duyệt/danh sách thành viên.

**Câu 16. Để kiểm tra custom error AlreadyRegistered, dùng matcher nào?**

**Đáp án:** await expect(registry.connect(alice).register("again")).to.be.revertedWithCustomError(registry,"AlreadyRegistered").withArgs(alice.address) (slide 32).

**Câu 17. RPC TrustKeys testnet được ghi trong phiếu là gì?**

**Đáp án:** https://l1testnet.trustkeys.network (slide 35).

**Câu 18. Lệnh đăng ký sau deploy sử dụng script nào?**

**Đáp án:** **[Cần đối chiếu]** Script register, ví dụ npx hardhat run scripts/register.js --network trustkeys; tên file chính xác chưa xác minh.

**Câu 19. Trình bày lệnh lấy instance ClassRegistry đã triển khai?**

**Đáp án:** const r = await ethers.getContractAt("ClassRegistry", addr) (slide 37).

**Câu 20. Trong Remix, environment được chọn để deploy qua MetaMask là gì?**

**Đáp án:** Injected Provider – MetaMask (tên giao diện có thể khác theo bản Remix).

**Câu 21. Trình bày lệnh chạy bộ kiểm thử Hardhat?**

**Đáp án:** npx hardhat test.

**Câu 22. Mục đích của loadFixture trong bài test là gì?**

**Đáp án:** Triển khai fixture một lần, dùng snapshot/revert để tái tạo state ban đầu nhanh và độc lập giữa test.

**Câu 23. Theo yêu cầu, một địa chỉ được register tối đa bao nhiêu lần trước khi deregister?**

**Đáp án:** Một lần cho đến khi deregister.

**Câu 24. Khi deregister một địa chỉ chưa có trong danh sách, lỗi nào được yêu cầu?**

**Đáp án:** **[Cần đối chiếu]** Lỗi chưa đăng ký (ví dụ NotRegistered()); tên custom error trong phiếu chưa xác minh.

**Câu 25. Thuật toán xóa giữ mảng đặc được yêu cầu là gì?**

**Đáp án:** Swap-and-pop (đổi phần tử cần xóa với phần tử cuối, rồi pop; cập nhật index nếu có).

**Câu 26. getSigners() trong bài test tạo các vai trò ví dụ nào?**

**Đáp án:** owner, alice, bob; getSigners() cung cấp 20 tài khoản test có sẵn tiền (slide 31).

**Câu 27. PRIVATE_KEY trong cấu hình được lấy từ đâu?**

**Đáp án:** Private key của ví testnet do sinh viên kiểm soát (ví dụ export từ MetaMask), lưu an toàn trong .env; không dùng khóa ví chính.

**Câu 28. Khi deploy lên TrustKeys, ai thanh toán gas?**

**Đáp án:** Tài khoản ký giao dịch deploy, trừ khi có cơ chế tài trợ gas.

**Câu 29. Câu lệnh nào đọc log sự kiện Registered?**

**Đáp án:** const evs = await r.queryFilter(r.filters.Registered()) (slide 37).

**Câu 30. Phiếu yêu cầu phiên bản Solidity nào trong cấu hình Hardhat?**

**Đáp án:** **[Cần đối chiếu]** Slide 27 yêu cầu compiler 0.8.24+ khi dùng Remix; phiên bản ghim chính xác trong hardhat.config.js của phiếu Lab 06 chưa xác minh.

**Câu 31. Gói nào được cài cùng Hardhat và toolbox trong phiếu?**

**Đáp án:** dotenv (slide 28).

**Câu 32. Trình bày lệnh bật báo cáo gas khi chạy test theo phiếu?**

**Đáp án:** **[Cần đối chiếu]** REPORT_GAS=true npx hardhat test (nếu cấu hình đọc biến REPORT_GAS); trên PowerShell: $env:REPORT_GAS='true'; npx hardhat test. Phiếu chưa xác minh.

**Câu 33. Hàm register nhận tham số theo khai báo nào?**

**Đáp án:** **[Cần đối chiếu]** Ví dụ function register(string calldata name) external; khai báo chính xác (visibility/data location) trong phiếu chưa xác minh.

**Câu 34. Owner được thiết lập tại đâu theo phiếu?**

**Đáp án:** Constructor, thường gán owner = msg.sender (hoặc truyền initialOwner vào Ownable).

**Câu 35. Trong swap-and-pop, thao tác cơ bản là gì?**

**Đáp án:** Ghi đè phần tử cần xóa bằng phần tử cuối rồi pop(); cập nhật mapping index, xóa dữ liệu thành viên.

**Câu 36. Bộ test cần xác nhận hành vi nào của register?**

**Đáp án:** Đăng ký tên hợp lệ, lưu đúng dữ liệu, tăng số thành viên và phát event; tên rỗng/đăng ký lặp phải revert.

**Câu 37. Quy tắc an toàn khóa riêng nào được nhấn mạnh?**

**Đáp án:** Không đưa private key lên Git, không chia sẻ, dùng khóa test riêng và .env.

**Câu 38. Coin nào dùng để trả gas trên TrustKeys theo ngữ cảnh mạng của lab?**

**Đáp án:** TKC (native testnet coin theo đề).

**Câu 39. Để đọc thông tin từ một hợp đồng bạn học, cần thông tin nào?**

**Đáp án:** Địa chỉ hợp đồng, ABI (hoặc artifact/interface) và đúng mạng/RPC.

**Câu 40. Bài nộp cần kèm thông tin on-chain nào?**

**Đáp án:** **[Cần đối chiếu]** Thông thường là địa chỉ contract đã deploy và transaction hash (kèm mạng/chain ID); checklist phiếu chưa xác minh.

**Câu 41. Khi khởi tạo dự án, phiếu yêu cầu chọn loại nào?**

**Đáp án:** JavaScript project (slide 28).

**Câu 42. Tại sao test cục bộ không cần chi trả phí giao dịch bằng coin thật?**

**Đáp án:** Local chain mô phỏng giao dịch, số dư và gas bằng tài sản test ảo không có giá trị thật.

**Câu 43. Khi register thành công, hợp đồng phát sự kiện nào?**

**Đáp án:** Registered.

**Câu 44. Cơ chế nào được đề xuất để chặn người không có quyền deregister?**

**Đáp án:** Modifier onlyOwner hoặc kiểm tra msg.sender với owner và revert nếu không có quyền.

**Câu 45. Hàm nào trong ví dụ console cho biết số thành viên?**

**Đáp án:** memberCount(), ví dụ await r.memberCount() (slide 37).

**Câu 46. Bài kiểm thử vòng lặp nhiều signer nhằm xác minh điều gì?**

**Đáp án:** Nhiều địa chỉ đăng ký độc lập, mapping/mảng và số lượng nhất quán, không đăng ký trùng.

**Câu 47. Tệp nào phải được git-ignore theo phiếu?**

**Đáp án:** .env; chỉ commit .env.example (slide 35).

**Câu 48. Điều kiện đạt lab bao gồm nội dung nào?**

**Đáp án:** **[Cần đối chiếu]** Test các hành vi đúng/sai đều pass, deploy testnet, register và kiểm tra state/log; tiêu chí chính xác trong phiếu chưa xác minh.

**Câu 49. Một website có thể dùng Registered event log vào việc gì?**

**Đáp án:** Index sự kiện để hiển thị lịch sử đăng ký hoặc xây dựng danh sách/cập nhật giao diện.

**Câu 50. Khi đẩy dự án lên Git, cần loại trừ gì?**

**Đáp án:** Loại .env/private key và secret. Slide 35 yêu cầu chỉ commit .env.example, không commit .env.

## Buổi 7. Smart Contract Programming II

*Nguồn: Bộ câu hỏi Buổi 7; Session07-slides.pdf, đặc biệt phần Lab 7 và tài liệu tham khảo.*

**Câu 1. Chuẩn token giúp ví và DEX tương tác với token như thế nào?**

**Đáp án:** Cung cấp interface chuẩn gồm hàm và event chung để ví/DEX tương tác mà không cần viết riêng cho từng token.

**Câu 2. Với ERC-20 có 18 decimals, 10^18 đơn vị cơ sở tương ứng bao nhiêu token?**

**Đáp án:** 1 token.

**Câu 3. Rủi ro lớn nhất khi cấp approve vô hạn là gì?**

**Đáp án:** Spender có thể lấy toàn bộ token được phép (kể cả token nhận thêm) nếu bị xâm phạm hoặc độc hại.

**Câu 4. ERC20Capped được dùng để làm gì?**

**Đáp án:** Đặt giới hạn tổng cung tối đa khi mint.

**Câu 5. EIP-2612 permit cho phép cấp allowance bằng cách nào?**

**Đáp án:** Chủ token ký thông điệp EIP-712 ngoài chuỗi; permit xác minh chữ ký rồi cập nhật allowance on-chain.

**Câu 6. Điểm phân biệt cốt lõi của ERC-721 là gì?**

**Đáp án:** Mỗi tokenId đại diện cho NFT riêng biệt, có quyền sở hữu độc lập.

**Câu 7. Hàm tokenURI(tokenId) thường trả về thông tin gì?**

**Đáp án:** URI trỏ đến metadata của NFT, thường là JSON mô tả tên, ảnh, thuộc tính; có thể là data URI.

**Câu 8. Ưu điểm cốt lõi của ERC-1155 là gì?**

**Đáp án:** Quản lý nhiều token ID (fungible, NFT, bán đồng nhất) trong một contract; hỗ trợ batch transfer.

**Câu 9. Trong kiến trúc proxy, trạng thái (storage) chủ yếu nằm ở đâu?**

**Đáp án:** Trong proxy contract.

**Câu 10. ERC-4626 chuẩn hóa mô hình nào?**

**Đáp án:** Tokenized Vault (tài sản cơ sở asset và share đại diện phần sở hữu).

**Câu 11. Hàm ERC-20 nào trả về tổng lượng token đang lưu hành?**

**Đáp án:** totalSupply() (tổng cung tồn tại, không nhất thiết bằng circulating supply thị trường).

**Câu 12. Token có 6 decimals: 2.500.000 đơn vị cơ sở bằng bao nhiêu token?**

**Đáp án:** 2,5 token.

**Câu 13. Nêu thói quen an toàn khi cấp quyền ERC-20.**

**Đáp án:** Approve đúng số lượng cần, đúng spender; kiểm tra và thu hồi allowance không dùng.

**Câu 14. ERC20Burnable bổ sung khả năng nào?**

**Đáp án:** Cho phép burn token của chính mình hoặc burnFrom theo allowance, giảm tổng cung.

**Câu 15. Trong quy trình permit, ai có thể gửi giao dịch on-chain và trả gas?**

**Đáp án:** Bất kỳ relayer hoặc bên được phép gửi chữ ký permit on-chain đều có thể trả gas.

**Câu 16. ownerOf(tokenId) trong ERC-721 trả về gì?**

**Đáp án:** Địa chỉ chủ sở hữu tokenId (revert nếu NFT không tồn tại theo triển khai chuẩn).

**Câu 17. Ưu điểm của metadata dạng on-chain data URI là gì?**

**Đáp án:** Metadata có thể giải mã trực tiếp từ dữ liệu contract, không phụ thuộc máy chủ/gateway bên ngoài.

**Câu 18. Hàm ERC-1155 nào chuyển nhiều loại token trong một giao dịch?**

**Đáp án:** safeBatchTransferFrom(from,to,ids,amounts,data).

**Câu 19. delegatecall của proxy thực thi mã implementation trên storage của hợp đồng nào?**

**Đáp án:** Storage của proxy (caller thực hiện delegatecall), không phải của implementation.

**Câu 20. Bốn thao tác chính của ERC-4626 là gì?**

**Đáp án:** deposit, mint, withdraw, redeem.

**Câu 21. balanceOf(address) trong ERC-20 cho biết gì?**

**Đáp án:** Số dư token của địa chỉ theo đơn vị cơ sở.

**Câu 22. Hàm nào cho phép chủ sở hữu trực tiếp chuyển token của mình?**

**Đáp án:** transfer(to,amount).

**Câu 23. Approve race có thể xuất hiện trong tình huống nào?**

**Đáp án:** Khi owner đổi allowance từ giá trị khác 0 sang giá trị khác 0, spender có thể tiêu allowance cũ trước giao dịch cập nhật rồi dùng tiếp allowance mới.

**Câu 24. ERC20Pausable thường dùng để làm gì?**

**Đáp án:** Dừng hoạt động chuyển token (bao gồm mint/burn tùy triển khai) khi sự cố xảy ra.

**Câu 25. Nonce trong permit có vai trò gì?**

**Đáp án:** Mỗi permit dùng một nonce; nonce tăng sau khi thành công để chống replay.

**Câu 26. balanceOf(owner) trong ERC-721 trả về gì?**

**Đáp án:** Số NFT mà owner sở hữu, không phải giá trị tokenId.

**Câu 27. Rủi ro của metadata lưu trên IPFS nếu không được pin là gì?**

**Đáp án:** Dữ liệu có thể không còn node lưu/cung cấp; CID tồn tại nhưng nội dung không truy cập được.

**Câu 28. Ứng dụng điểm thưởng đồng nhất phù hợp nhất với chuẩn token nào?**

**Đáp án:** ERC-20.

**Câu 29. Khi nâng cấp proxy từ V1 lên V2, thành phần nào thường thay đổi và thành phần nào được giữ?**

**Đáp án:** Đổi địa chỉ implementation; giữ địa chỉ proxy, storage và số dư nếu layout tương thích.

**Câu 30. Trong Lab 7, ClassToken và ClassBadge lần lượt theo chuẩn nào?**

**Đáp án:** ClassToken: ERC-20 capped; ClassBadge: ERC-721 với JSON on-chain (Session 7, Lab 7).

**Câu 31. Event nào ghi nhận việc chuyển ERC-20?**

**Đáp án:** Transfer(from,to,value).

**Câu 32. DEX thường dùng cặp thao tác nào để lấy token từ ví theo quyền được cấp?**

**Đáp án:** approve(router,amount) rồi router dùng transferFrom(owner,...,amount).

**Câu 33. Nêu một cách giảm rủi ro khi thay đổi allowance ERC-20.**

**Đáp án:** Đặt allowance về 0, chờ xác nhận rồi cấp mức mới; hoặc dùng tăng/giảm allowance phù hợp và hạn chế quyền cấp.

**Câu 34. Ownable và AccessControl khác nhau như thế nào?**

**Đáp án:** Ownable quản lý một owner; AccessControl quản lý nhiều role với quyền và thành viên riêng.

**Câu 35. Deadline trong permit có vai trò gì?**

**Đáp án:** Hạn cuối chữ ký permit có hiệu lực; quá deadline phải bị từ chối.

**Câu 36. safeTransferFrom của ERC-721 kiểm tra thêm điều gì so với transferFrom?**

**Đáp án:** Nếu to là contract, kiểm tra onERC721Received trả selector đúng; nếu không thì revert.

**Câu 37. Chuỗi tiền tố của data URI JSON mã hóa Base64 trong bài là gì?**

**Đáp án:** data:application/json;base64,

**Câu 38. Vật phẩm sưu tầm độc bản phù hợp với chuẩn nào?**

**Đáp án:** ERC-721.

**Câu 39. Vì sao proxy dùng initialize() thay vì dựa vào constructor của implementation để khởi tạo state?**

**Đáp án:** Constructor chạy trên storage implementation khi deploy, không khởi tạo storage proxy; initialize chạy qua proxy một lần.

**Câu 40. Vì sao Lab 7 ghim OpenZeppelin 5.0.2 và EVM paris?**

**Đáp án:** TrustKeys không hỗ trợ các opcode Cancun như MCOPY được dùng ở bản OZ mới; ghim OZ 5.0.2 và EVM paris để tương thích (Session 7, Lab 7).

**Câu 41. Tính chất đồng nhất của token ERC-20 được hiểu như thế nào?**

**Đáp án:** Các đơn vị cùng loại có thể thay thế lẫn nhau theo giá trị.

**Câu 42. allowance(owner, spender) biểu thị điều gì?**

**Đáp án:** Số token spender còn được phép tiêu từ owner.

**Câu 43. SafeERC20 hữu ích trong trường hợp nào?**

**Đáp án:** Tương tác ERC-20 không đồng nhất về giá trị trả về; xử lý token trả false hoặc không trả dữ liệu đúng cách.

**Câu 44. Khi cung cấp chức năng mint token, cần bảo vệ điều gì?**

**Đáp án:** Giới hạn quyền mint (onlyOwner/MINTER_ROLE), kiểm tra cap và quy tắc phát hành.

**Câu 45. EIP-712 domain chứa chainId và địa chỉ hợp đồng nhằm mục đích gì?**

**Đáp án:** Ràng buộc chữ ký theo chain và hợp đồng xác minh, chống replay sang domain khác.

**Câu 46. setApprovalForAll trong ERC-721 cấp quyền gì?**

**Đáp án:** Cấp/thu hồi quyền cho operator quản lý toàn bộ NFT của owner trong contract đó.

**Câu 47. EIP-5192 mô tả loại NFT nào?**

**Đáp án:** Minimal Soulbound NFT, NFT khóa chuyển nhượng; locked(tokenId) xác định trạng thái khóa.

**Câu 48. Trò chơi có vàng đồng nhất và nhiều loại kiếm nên chọn chuẩn nào để quản lý chung?**

**Đáp án:** ERC-1155: mỗi loại vàng/kiếm có ID và số lượng riêng.

**Câu 49. Nêu biện pháp tránh storage collision khi nâng cấp hợp đồng proxy.**

**Đáp án:** Giữ thứ tự/kiểu storage cũ, chỉ thêm biến phù hợp ở cuối hoặc dùng namespaced storage, kiểm tra layout trước upgrade.

**Câu 50. Trong Lab 7, kiểm tra metadata on-chain bằng thao tác nào?**

**Đáp án:** Gọi tokenURI(tokenId), bỏ prefix data URI và decode Base64 để đọc JSON/ảnh SVG (Session 7, Lab 7).

## Buổi 8. An toàn hợp đồng thông minh

*Nguồn: Bộ câu hỏi Buổi 8; Session08-slides.pdf, đặc biệt secure-development lifecycle, threat modeling, invariant và Lab 8.*

**Câu 1. Nguyên nhân trực tiếp gây reentrancy trong hàm withdraw() là gì?**

**Đáp án:** External call chuyển ETH xảy ra trước khi cập nhật balances; callback có thể gọi lại withdraw khi số dư cũ còn tồn tại.

**Câu 2. Trình bày thứ tự Checks–Effects–Interactions (CEI).**

**Đáp án:** Checks (kiểm tra) → Effects (cập nhật state) → Interactions (gọi hợp đồng ngoài/chuyển tiền).

**Câu 3. Điều gì xảy ra nếu setOwner(address n) không kiểm tra onlyOwner?**

**Đáp án:** Bất kỳ ai cũng có thể đổi owner và chiếm các quyền quản trị liên quan.

**Câu 4. Solidity từ phiên bản 0.8 xử lý overflow và underflow mặc định thế nào?**

**Đáp án:** Mặc định kiểm tra và revert nếu overflow/underflow; ngoại lệ trong unchecked.

**Câu 5. Vì sao không nên dùng giá spot của một pool DEX làm oracle duy nhất?**

**Đáp án:** Giá spot dễ bị thao túng khi thanh khoản thấp hoặc qua giao dịch lớn; oracle sai kéo theo vay/thanh lý sai.

**Câu 6. Nêu các yếu tố giúp hạn chế signature replay.**

**Đáp án:** Nonce, deadline, chainId, verifying contract/domain EIP-712 và ràng buộc nội dung ký.

**Câu 7. Threat modeling cần xác định những thành phần nào?**

**Đáp án:** Assets, actors, trust assumptions, invariants (Session 8, slide Threat modeling).

**Câu 8. Slither là công cụ gì?**

**Đáp án:** Công cụ phân tích tĩnh Solidity của Trail of Bits, phát hiện mẫu lỗi không cần thực thi contract.

**Câu 9. Giải thích nhận định ‘Audited ≠ safe’.**

**Đáp án:** Audit chỉ bao phủ phạm vi, phiên bản code, thời gian và giả định nhất định; không bảo đảm không còn lỗi.

**Câu 10. Sự cố Parity multisig năm 2017 gây hậu quả gì với khoảng 514 nghìn ETH?**

**Đáp án:** Khoảng 514.000 ETH bị đóng băng do thư viện multisig bị vô hiệu hóa (khác sự cố đánh cắp Parity trước đó).

**Câu 11. Kẻ tấn công khai thác external call trước cập nhật số dư bằng cách nào?**

**Đáp án:** Callback của bên nhận có thể gọi lại withdraw trước khi balances được cập nhật, làm rút nhiều lần trên cùng số dư; phòng bằng CEI/guard.

**Câu 12. Modifier nonReentrant có mục đích gì?**

**Đáp án:** Khóa tái nhập để ngăn gọi lồng vào hàm được bảo vệ trong cùng luồng thực thi.

**Câu 13. Vì sao tx.origin không phù hợp để kiểm tra phân quyền?**

**Đáp án:** tx.origin luôn là EOA gốc; hợp đồng trung gian có thể gọi thay người dùng, vượt kiểm tra nếu chỉ kiểm tra tx.origin.

**Câu 14. unchecked { } trong Solidity 0.8 có tác dụng gì?**

**Đáp án:** Tắt kiểm tra overflow/underflow cho phép toán trong khối; số nguyên có thể wrap-around.

**Câu 15. Nêu các cách phòng chống thao túng oracle.**

**Đáp án:** Nhiều nguồn giá độc lập, TWAP, kiểm tra độ mới/biên độ, circuit breaker.

**Câu 16. Rủi ro khi delegatecall tới mã không đáng tin là gì?**

**Đáp án:** Mã đích chạy trong storage của hợp đồng gọi và có thể sửa owner/số dư hoặc trạng thái quan trọng.

**Câu 17. Invariant trong bảo mật smart contract là gì?**

**Đáp án:** Thuộc tính an toàn phải luôn đúng sau mọi trạng thái hợp lệ của hợp đồng.

**Câu 18. Lệnh chạy Slither tại thư mục dự án Hardhat là gì?**

**Đáp án:** slither .

**Câu 19. Một báo cáo audit có giới hạn về những yếu tố nào?**

**Đáp án:** Scope, commit/phiên bản, thời điểm, phương pháp, giả định và các phần ngoài phạm vi.

**Câu 20. Vụ Ronin năm 2022 chủ yếu liên quan tới rủi ro nào?**

**Đáp án:** Khóa validator/đa chữ ký bridge bị chiếm quyền, cho phép phê duyệt rút trái phép.

**Câu 21. Cross-function reentrancy là gì?**

**Đáp án:** Callback gọi vào hàm khác dùng chung state khi state chưa nhất quán, dù hàm gốc đã được bảo vệ riêng.

**Câu 22. Giải thích mô hình pull-over-push.**

**Đáp án:** Ghi quyền nhận tiền rồi để từng người chủ động claim, thay vì lặp gửi cho tất cả.

**Câu 23. Phân biệt msg.sender và tx.origin.**

**Đáp án:** msg.sender là caller trực tiếp; tx.origin là EOA bắt đầu giao dịch.

**Câu 24. Trong Solidity trước 0.8, uint8 có giá trị 255 cộng 1 có thể cho kết quả gì?**

**Đáp án:** 0 (wrap-around modulo 256, nếu không dùng thư viện kiểm tra).

**Câu 25. Sandwich attack trong giao dịch DEX diễn ra như thế nào?**

**Đáp án:** Kẻ tìm MEV đặt giao dịch trước và sau lệnh nạn nhân, làm giá thực hiện bất lợi và hưởng chênh lệch; giảm slippage tolerance và dùng bảo vệ MEV.

**Câu 26. Vì sao phải kiểm tra giá trị trả về của external call?**

**Đáp án:** Low-level call có thể trả false mà không tự revert; bỏ qua kết quả có thể làm state và thanh toán không nhất quán.

**Câu 27. Nêu một invariant của EtherBank trong mô hình lab.**

**Đáp án:** Trong lab không có ETH gửi cưỡng bức: sum(balances) == address(bank).balance (Session 8, slide Invariant example).

**Câu 28. Fuzz testing là gì?**

**Đáp án:** Sinh nhiều đầu vào ngẫu nhiên/biên để tìm tình huống làm vi phạm thuộc tính hoặc assertion.

**Câu 29. Bug bounty khuyến khích hoạt động gì?**

**Đáp án:** Khuyến khích báo cáo lỗ hổng có trách nhiệm và trao thưởng theo phạm vi công bố.

**Câu 30. Sự cố Wormhole năm 2022 liên quan tới lỗi gì?**

**Đáp án:** Lỗi xác minh thông điệp/chữ ký của guardian khiến tài sản đại diện được mint không có bảo chứng hợp lệ.

**Câu 31. Sự kiện The DAO năm 2016 liên quan đến lỗ hổng nào?**

**Đáp án:** Reentrancy.

**Câu 32. Trong withdraw đã vá, cập nhật nào cần diễn ra trước chuyển ETH?**

**Đáp án:** Đặt balances[msg.sender] = 0 (hoặc giảm số dư) trước external call.

**Câu 33. Vì sao unprotected initializer của proxy nguy hiểm?**

**Đáp án:** Người ngoài có thể gọi initializer trước và chiếm quyền owner/role, nếu proxy chưa được khởi tạo đúng.

**Câu 34. Phép chia số nguyên trong Solidity có rủi ro gì?**

**Đáp án:** Chia nguyên làm mất phần lẻ (làm tròn về 0), có thể gây sai số hoặc thao túng giá trị nếu thứ tự tính không đúng.

**Câu 35. Nêu biện pháp giảm rủi ro front-running/MEV.**

**Đáp án:** Giới hạn slippage, deadline, dùng private/protected order flow hoặc cơ chế batch auction phù hợp.

**Câu 36. Vì sao vòng lặp chi trả không giới hạn có thể gây DoS?**

**Đáp án:** Chi phí tăng theo số người, có thể vượt block gas limit; một người nhận lỗi cũng có thể làm toàn bộ vòng lặp revert.

**Câu 37. Vì sao cần xác định trust assumptions trước khi viết hợp đồng?**

**Đáp án:** Để xác định ai/cái gì được tin, các điểm có thể bị kiểm soát và thiết kế quyền, test, invariant đúng.

**Câu 38. Invariant testing khác property test đơn giản thế nào?**

**Đáp án:** Invariant test kiểm tra thuộc tính sau chuỗi lời gọi ngẫu nhiên và nhiều trạng thái; property test đơn giản thường tập trung vào một thao tác/đầu vào.

**Câu 39. Giám sát sau triển khai nên có những gì?**

**Đáp án:** Theo dõi event và giao dịch, cảnh báo invariant bị vi phạm, thay đổi quyền, giá bất thường; có quy trình phản ứng sự cố.

**Câu 40. Sau khi vá EtherBank bằng CEI và guard, thử lại tấn công reentrancy phải cho kết quả gì?**

**Đáp án:** Cùng bài tấn công phải revert, không thể rút cạn quỹ (Session 8, Lab 8).

**Câu 41. Read-only reentrancy gây rủi ro gì?**

**Đáp án:** Một view có thể đọc state tạm thời không nhất quán trong callback; giao thức khác dùng dữ liệu đó để ra quyết định sai.

**Câu 42. Vì sao nên kết hợp CEI với reentrancy guard?**

**Đáp án:** CEI giảm cửa sổ state không nhất quán; guard bổ sung lớp phòng thủ khi có callback và luồng phức tạp.

**Câu 43. Nêu nguyên tắc access control an toàn.**

**Đáp án:** Least privilege, kiểm tra msg.sender/role, bảo vệ initializer và quyền admin; multisig/timelock cho quyền nhạy cảm.

**Câu 44. Khi tính toán số học Solidity nên chú ý điều gì?**

**Đáp án:** Kiểm tra overflow/underflow, làm tròn, scale/decimals, chia cho 0 và thứ tự nhân chia; chỉ dùng unchecked khi có chứng minh giới hạn.

**Câu 45. Flash loan có thể hỗ trợ thao túng oracle như thế nào?**

**Đáp án:** Flash loan cung cấp vốn lớn tạm thời, có thể làm giá spot biến động trong một giao dịch; phòng bằng oracle độc lập/TWAP.

**Câu 46. Vì sao block.timestamp hoặc blockhash không phù hợp làm nguồn ngẫu nhiên mạnh?**

**Đáp án:** Validator có khả năng ảnh hưởng timestamp, lựa chọn/thao túng một phần kết quả; dữ liệu cũng có thể dự đoán được, không đủ cho ngẫu nhiên bảo mật.

**Câu 47. Invariant nên được sử dụng trong những hoạt động nào?**

**Đáp án:** Thiết kế/threat modeling, property/invariant tests, formal verification và monitoring.

**Câu 48. Formal verification theo slide nhằm chứng minh điều gì?**

**Đáp án:** Chứng minh code thỏa đặc tả toán học đã viết, trong mô hình/giả định được xác định.

**Câu 49. Nêu trình tự secure-development lifecycle theo slide.**

**Đáp án:** Threat model → static analysis (Slither) → fuzz/invariant → audit → bug bounty → monitor (Session 8, mục tiêu học tập).

**Câu 50. Nguyên tắc đạo đức khi kiểm thử bảo mật smart contract là gì?**

**Đáp án:** Chỉ kiểm thử trên môi trường sở hữu/được ủy quyền; tuân thủ phạm vi, báo cáo có trách nhiệm, không khai thác tài sản thật.

## Buổi 9. Full-stack DApp Development

*Nguồn: Bộ câu hỏi Buổi 9; không có slide riêng Buổi 9 trong file ZIP. Đáp án là lời giải dựa trên thuật ngữ/kỹ thuật chuẩn theo câu hỏi; chi tiết bài học chưa xác minh.*

**Câu 1. Trong DApp Web3, trạng thái và số dư token được lưu ở đâu?**

**Đáp án:** Trên blockchain, trong state/storage của tài khoản hoặc smart contract token.

**Câu 2. createPublicClient của viem có chức năng chính gì?**

**Đáp án:** Tạo public client để đọc dữ liệu blockchain/RPC, mô phỏng và theo dõi giao dịch.

**Câu 3. EIP-1193 chuẩn hóa giao diện nào?**

**Đáp án:** Giao diện Ethereum Provider của ví, gồm request và các event chuẩn.

**Câu 4. WalletConnect v2 hỗ trợ kết nối ví di động với DApp bằng cách nào?**

**Đáp án:** Qua QR/deep link, ghép nối phiên kết nối mã hóa giữa DApp và ví thông qua relay.

**Câu 5. Hook wagmi nào dùng để đọc dữ liệu smart contract?**

**Đáp án:** useReadContract.

**Câu 6. Nêu trình tự khuyến nghị khi gửi giao dịch ghi bằng viem.**

**Đáp án:** simulateContract → walletClient.writeContract(request) → publicClient.waitForTransactionReceipt({hash}) → cập nhật UI.

**Câu 7. Khi cần truy vấn lịch sử hàng triệu sự kiện, nên sử dụng giải pháp nào?**

**Đáp án:** Indexer (ví dụ The Graph, Ponder, Subsquid) và cơ sở dữ liệu truy vấn chuyên dụng.

**Câu 8. Địa chỉ ipfs://CID biểu thị điều gì?**

**Đáp án:** URI dùng Content Identifier (CID) để định danh nội dung theo hash, không phụ thuộc vị trí máy chủ.

**Câu 9. Thành phần nào của ERC-4337 có thể tài trợ phí gas?**

**Đáp án:** Paymaster.

**Câu 10. EIP-7702 cho phép EOA thực hiện điều gì?**

**Đáp án:** EOA có thể ủy quyền thực thi code của một contract (delegation), nhận tính năng giống smart account.

**Câu 11. Phân biệt thao tác READ và WRITE trong DApp.**

**Đáp án:** READ: eth_call, không đổi state và không gửi giao dịch on-chain. WRITE: ký/gửi giao dịch, tốn gas và có thể đổi state.

**Câu 12. Hàm viem nào đọc balanceOf của ERC-20?**

**Đáp án:** publicClient.readContract({address,abi,functionName:'balanceOf',args:[owner]}).

**Câu 13. EIP-6963 giải quyết vấn đề gì khi có nhiều ví trình duyệt?**

**Đáp án:** Phát hiện nhiều injected wallet provider mà không tranh chấp window.ethereum.

**Câu 14. SIWE (EIP-4361) xác thực người dùng như thế nào?**

**Đáp án:** Sign-In with Ethereum: ký thông điệp chuẩn chứa domain, địa chỉ, nonce, chain ID…; server xác minh chữ ký và tạo phiên đăng nhập.

**Câu 15. Thư viện nào cung cấp React hooks, caching và wallet connectors trên nền viem?**

**Đáp án:** wagmi.

**Câu 16. Nếu receipt có status = 0, DApp nên hiển thị gì?**

**Đáp án:** Hiển thị giao dịch thất bại/reverted; không cập nhật số dư như thành công. Lưu ý receipt viem dùng status 'reverted'/'success'.

**Câu 17. getLogs phù hợp để truy vấn dữ liệu trong phạm vi nào?**

**Đáp án:** Phạm vi block nhỏ/vừa, lọc theo địa chỉ/event; phạm vi rất lớn cần indexer.

**Câu 18. Arweave được giới thiệu với mô hình lưu trữ nào?**

**Đáp án:** Lưu trữ dài hạn hướng tới vĩnh viễn (permanent storage) với mô hình kinh tế của Arweave.

**Câu 19. Bundler trong ERC-4337 làm nhiệm vụ gì?**

**Đáp án:** Thu thập UserOperation, mô phỏng/xác thực và gửi bundle giao dịch gọi EntryPoint.

**Câu 20. EIP-7702 sử dụng loại giao dịch nào?**

**Đáp án:** Type 0x04 (set-code transaction).

**Câu 21. Ví người dùng đóng vai trò gì trong kiến trúc DApp?**

**Đáp án:** Giữ khóa, kết nối tài khoản, chọn mạng, ký thông điệp và giao dịch; không chuyển khóa cho frontend.

**Câu 22. createWalletClient của viem thường dùng để làm gì?**

**Đáp án:** Thực hiện thao tác yêu cầu wallet ký/gửi giao dịch hoặc ký thông điệp.

**Câu 23. Method EIP-1193 nào yêu cầu kết nối tài khoản ví?**

**Đáp án:** eth_requestAccounts.

**Câu 24. Đăng nhập SIWE bằng chữ ký thông điệp có cần phí gas on-chain không?**

**Đáp án:** Không, ký off-chain và server kiểm tra chữ ký; không cần giao dịch on-chain cho SIWE thông thường.

**Câu 25. Hook wagmi nào theo dõi giao dịch đến khi có receipt?**

**Đáp án:** useWaitForTransactionReceipt.

**Câu 26. Khi giao dịch đang PENDING, giao diện nên hiển thị gì?**

**Đáp án:** Trạng thái pending, transaction hash/link nếu có, tránh gửi lặp; chờ receipt.

**Câu 27. The Graph cung cấp cơ chế nào để truy vấn dữ liệu blockchain?**

**Đáp án:** Index event/blockchain thông qua subgraph, truy vấn dữ liệu bằng GraphQL.

**Câu 28. Khi tokenURI trả về data:application/json;base64,..., frontend nên xử lý ra sao?**

**Đáp án:** Tách prefix, decode Base64, parse JSON; xử lý image/SVG an toàn khi render.

**Câu 29. EntryPoint trong ERC-4337 làm nhiệm vụ gì?**

**Đáp án:** Contract điều phối validate và execute UserOperation, thu phí gas và thanh toán bundler theo ERC-4337.

**Câu 30. Rủi ro bảo mật đáng chú ý của smart account là gì?**

**Đáp án:** Lỗi logic xác thực/quyền, module hoặc upgrade độc hại, chữ ký/replay và phụ thuộc bundler/paymaster.

**Câu 31. Thao tác nào thực sự thay đổi trạng thái on-chain trong DApp?**

**Đáp án:** WRITE đã được thực thi thành công trên blockchain (transaction).

**Câu 32. Vì sao dùng defineChain khi cấu hình TrustKeys?**

**Đáp án:** Khai báo chain ID, native currency, RPC URL… cho chain tùy chỉnh mà viem chưa có sẵn.

**Câu 33. Sự kiện nào trong EIP-6963 thông báo provider ví?**

**Đáp án:** eip6963:announceProvider.

**Câu 34. Trong WalletConnect v2, khóa riêng có được chuyển cho DApp hay relay không?**

**Đáp án:** Không; private key ở ví, relay chỉ chuyển tiếp thông điệp phiên kết nối mã hóa.

**Câu 35. RainbowKit và ConnectKit hỗ trợ phần nào của frontend DApp?**

**Đáp án:** UI kết nối/chọn ví, tài khoản và mạng.

**Câu 36. Vì sao cần simulateContract trước khi gửi giao dịch?**

**Đáp án:** Phát hiện revert/ước lượng khả năng thực thi trước khi gửi, tạo request phù hợp; không đảm bảo giao dịch thành công nếu state đổi.

**Câu 37. Ponder được dùng vào mục đích gì?**

**Đáp án:** Indexer blockchain phục vụ ứng dụng TypeScript, xử lý event và cung cấp dữ liệu truy vấn.

**Câu 38. Vì sao có CID IPFS vẫn chưa bảo đảm dữ liệu được lưu vĩnh viễn?**

**Đáp án:** CID chỉ định danh nội dung; phải có node lưu/pin và phục vụ nội dung.

**Câu 39. Smart Account theo ERC-4337 có thể hỗ trợ những tính năng nào?**

**Đáp án:** Batch transaction, tài trợ gas, session key, social recovery, giới hạn chi tiêu (tùy triển khai).

**Câu 40. EIP-7702 đem lại lợi ích gì cho EOA hiện có?**

**Đáp án:** Giữ địa chỉ EOA hiện có nhưng có thể dùng logic smart account như batch hoặc sponsorship tùy code ủy quyền.

**Câu 41. Thao tác READ của Web3 thường sử dụng lời gọi RPC nào?**

**Đáp án:** eth_call.

**Câu 42. Giá trị balanceOf đọc qua viem thường có kiểu dữ liệu JavaScript nào?**

**Đáp án:** bigint.

**Câu 43. wallet_switchEthereumChain dùng để làm gì?**

**Đáp án:** Yêu cầu ví chuyển sang chainId đã chỉ định.

**Câu 44. Nonce trong thông điệp SIWE có vai trò gì?**

**Đáp án:** Thử thách một lần chống replay thông điệp đăng nhập; server phải kiểm tra và tiêu nonce.

**Câu 45. Hook nào dùng theo dõi event Transfer của smart contract?**

**Đáp án:** useWatchContractEvent (wagmi), lọc eventName: 'Transfer'.

**Câu 46. Vì sao không nên cập nhật số dư thành công trước khi có receipt?**

**Đáp án:** Giao dịch pending có thể revert, bị thay thế hoặc không được đưa vào block; cần receipt thành công rồi đồng bộ state.

**Câu 47. Công cụ nào được giới thiệu để index dữ liệu lịch sử với thông lượng cao?**

**Đáp án:** **[Cần đối chiếu]** Subsquid là ví dụ indexer thông lượng cao; chưa có slide Buổi 9 để xác minh tên công cụ đúng theo bài.

**Câu 48. Metadata và SVG của ClassBadge trong bài học được lưu như thế nào?**

**Đáp án:** On-chain, tokenURI trả data:application/json;base64,...; JSON có ảnh SVG dạng data URI (tham chiếu Lab 7).

**Câu 49. UserOperation trong ERC-4337 là gì?**

**Đáp án:** Đối tượng yêu cầu thao tác của smart account (sender, nonce, callData, thông số gas, chữ ký…), được bundler gửi qua EntryPoint.

**Câu 50. Rủi ro quan trọng khi ký ủy quyền EIP-7702 là gì?**

**Đáp án:** Ký ủy quyền tới code độc hại có thể trao quyền thực thi trên EOA, làm mất tài sản; kiểm tra chain, code và quyền trước khi ký.

## Buổi 10. DeFi, AMM, Lending, Stablecoin, Oracle & Staking

*Nguồn: TổngHợpLýThuyết_BộCâuHỏiÔnTập_Slide10.docx, phần A và B.*

**Câu 1. DeFi là gì?**

**Đáp án:** Decentralized Finance: dịch vụ tài chính thông qua blockchain và smart contract, giảm phụ thuộc trung gian.

**Câu 2. Permissionless có nghĩa là gì?**

**Đáp án:** Bất kỳ ai đáp ứng điều kiện của giao thức đều có thể sử dụng, không cần tổ chức trung gian cấp phép.

**Câu 3. Composability là gì?**

**Đáp án:** Khả năng kết hợp nhiều giao thức DeFi trong cùng ứng dụng/chiến lược.

**Câu 4. TVL là gì?**

**Đáp án:** Total Value Locked: tổng giá trị tài sản được khóa/gửi trong giao thức; không phải thước đo an toàn tuyệt đối.

**Câu 5. Tại sao composability vừa là lợi thế vừa là rủi ro?**

**Đáp án:** Tạo sản phẩm mới từ các giao thức có sẵn, nhưng lỗi ở một giao thức có thể lan sang các giao thức phụ thuộc.

**Câu 6. Năm nhóm rủi ro DeFi được nhấn mạnh là gì?**

**Đáp án:** Smart contract, thiết kế kinh tế, oracle, quản trị và pháp lý.

**Câu 7. DEX là gì?**

**Đáp án:** Decentralized Exchange: sàn đổi token thông qua blockchain và smart contract.

**Câu 8. Order book khác AMM như thế nào?**

**Đáp án:** Order book khớp lệnh mua/bán; AMM tính giá dựa trên dự trữ trong liquidity pool.

**Câu 9. Công thức của constant-product AMM là gì?**

**Đáp án:** x × y = k (không tính phí).

**Câu 10. Giá spot của X tính theo Y được tính như thế nào?**

**Đáp án:** P = y/x (đơn vị Y/X).

**Câu 11. Khi người dùng đưa X vào pool để lấy Y, điều gì xảy ra?**

**Đáp án:** Dự trữ X tăng, Y giảm, giá spot X tính theo Y giảm.

**Câu 12. Công thức getAmountOut của Uniswap v2 là gì?**

**Đáp án:** amountOut = (0,997 × amountIn × reserveOut)/(reserveIn + 0,997 × amountIn) (phí 0,3%).

**Câu 13. Slippage là gì?**

**Đáp án:** Chênh lệch giữa giá/kết quả dự kiến và giá/kết quả thực thi.

**Câu 14. Price impact là gì?**

**Đáp án:** Mức độ chính lệnh giao dịch làm thay đổi giá trong pool.

**Câu 15. Khi nào price impact thường lớn?**

**Đáp án:** Khi lượng giao dịch lớn so với thanh khoản pool.

**Câu 16. Một pool có 100.000 X và 200.000 Y. Giá spot ban đầu là bao nhiêu?**

**Đáp án:** 200.000/100.000 = 2 Y/X.

**Câu 17. Với phí 0,3%, giao dịch đầu vào 10.000 X có lượng hiệu dụng bao nhiêu?**

**Đáp án:** 10.000 × 0,997 = 9.970 X; phí = 30 X.

**Câu 18. Vì sao chia một lệnh lớn thành các lệnh nhỏ không tự động loại bỏ price impact?**

**Đáp án:** Mỗi lệnh thay đổi dự trữ; lệnh kế tiếp giao dịch theo tỷ lệ mới. Nếu không có thay đổi bên ngoài, chia nhỏ không tự xóa price impact.

**Câu 19. Impermanent loss (IL) là gì?**

**Đáp án:** Chênh lệch tương đối giữa giá trị cung cấp thanh khoản (LP) và giá trị chỉ giữ token (HODL) khi tỷ lệ giá thay đổi, chưa tính phí.

**Câu 20. Công thức IL của pool 50/50 là gì?**

**Đáp án:** IL = 2√r/(1+r) − 1, với r = giá mới/giá cũ.

**Câu 21. Khi giá tăng gấp đôi r=2, IL xấp xỉ bao nhiêu?**

**Đáp án:** 2√2/3 − 1 ≈ −5,72%.

**Câu 22. Khi giá tăng gấp bốn r=4, IL là bao nhiêu?**

**Đáp án:** 2√4/5 − 1 = −20%.

**Câu 23. IL có đối xứng không?**

**Đáp án:** Có: IL(r) = IL(1/r); tăng gấp đôi hay giảm một nửa đều cho IL ≈ −5,72%.

**Câu 24. LP token đại diện cho điều gì?**

**Đáp án:** Phần sở hữu của LP trong pool, dùng để nhận lại tài sản/phí tương ứng theo cơ chế pool.

**Câu 25. Thanh khoản trong Uniswap v2 được phân bổ như thế nào?**

**Đáp án:** Trên toàn bộ đường cong giá, từ gần 0 đến vô hạn.

**Câu 26. Concentrated liquidity trong Uniswap v3 là gì?**

**Đáp án:** LP tự chọn khoảng giá để tập trung thanh khoản; chỉ hoạt động/kiếm phí swap trong khoảng đó.

**Câu 27. Ưu điểm của concentrated liquidity là gì?**

**Đáp án:** Tăng hiệu quả sử dụng vốn và thanh khoản quanh vùng giá được chọn.

**Câu 28. Đánh đổi của Uniswap v3 là gì?**

**Đáp án:** Phải quản lý khoảng giá, theo dõi/rebalance vị thế; ra ngoài khoảng không kiếm thêm phí swap; có rủi ro IL.

**Câu 29. Hai khái niệm nổi bật của Uniswap v4 là gì?**

**Đáp án:** Hooks (tùy chỉnh hành vi pool) và Singleton (nhiều pool dùng chung kiến trúc hợp đồng).

**Câu 30. Curve StableSwap phù hợp với loại tài sản nào?**

**Đáp án:** Tài sản có giá tương quan gần nhau, ví dụ USDC/USDT, ETH/stETH.

**Câu 31. Vì sao DeFi lending thường yêu cầu thế chấp vượt mức?**

**Đáp án:** Không dựa vào tín dụng/thu hồi nợ truyền thống; thế chấp vượt mức tạo đệm bảo đảm khi giá giảm.

**Câu 32. LTV là gì?**

**Đáp án:** Loan-to-Value = giá trị nợ/giá trị tài sản thế chấp × 100%.

**Câu 33. Health factor (HF) được tính như thế nào?**

**Đáp án:** HF = (giá trị thế chấp × liquidation threshold)/giá trị nợ (mô hình một loại tài sản).

**Câu 34. Điều kiện thanh lý theo slide là gì?**

**Đáp án:** HF < 1: có thể bị thanh lý; HF = 1: chạm ngưỡng; HF > 1: chưa chạm ngưỡng.

**Câu 35. Một vị thế có thế chấp 1.600 USD, nợ 1.000 USD, ngưỡng thanh lý 75%. HF là bao nhiêu?**

**Đáp án:** HF = 1.600 × 0,75/1.000 = 1,2, chưa chạm ngưỡng thanh lý.

**Câu 36. Utilization và lãi suất lending liên hệ với nhau thế nào?**

**Đáp án:** U = đã vay/tổng tài sản có thể cho vay. U tăng thì lãi vay thường tăng, đặc biệt khi vượt kink.

**Câu 37. Flash loan là gì?**

**Đáp án:** Vay không cần thế chấp nhưng phải hoàn trả gốc và phí trong cùng một transaction.

**Câu 38. Điều gì xảy ra nếu người vay không hoàn trả flash loan?**

**Đáp án:** Toàn bộ thay đổi state trong giao dịch bị revert; gas đã dùng vẫn có thể mất.

**Câu 39. Atomicity có nghĩa là gì?**

**Đáp án:** Các bước trong giao dịch cùng thành công hoặc cùng bị hủy.

**Câu 40. Flash loan có những ứng dụng hợp lệ nào?**

**Đáp án:** Arbitrage, đổi tài sản thế chấp, tái cấu trúc khoản vay, tự thanh lý.

**Câu 41. Flash loan có phải bản thân nó là một cuộc tấn công không?**

**Đáp án:** Không; là công cụ tài chính hợp lệ, nhưng có thể bị lợi dụng để khai thác lỗ hổng.

**Câu 42. Liquidation liên quan đến MEV như thế nào?**

**Đáp án:** Các bot cạnh tranh thứ tự giao dịch để thanh lý trước và nhận thưởng; cơ hội MEV.

**Câu 43. Stablecoin là gì?**

**Đáp án:** Token được thiết kế giữ giá tương đối ổn định theo peg, thường 1 USD.

**Câu 44. Ba nhóm stablecoin trong slide là gì?**

**Đáp án:** Fiat-backed (USDC/USDT), crypto over-collateralized (DAI), algorithmic (UST lịch sử).

**Câu 45. Rủi ro của stablecoin fiat-backed là gì?**

**Đáp án:** Rủi ro tổ chức phát hành, dự trữ, ngân hàng lưu ký và khả năng đóng băng ví.

**Câu 46. DAI được tạo theo cơ chế nào trong bài giảng?**

**Đáp án:** Khóa tài sản crypto trong CDP/Vault với giá trị thế chấp vượt mức để tạo DAI.

**Câu 47. Điều gì đã xảy ra trong vụ sụp đổ Terra/UST tháng 5/2022?**

**Đáp án:** UST mất peg → mint thêm LUNA qua cơ chế arbitrage → giá LUNA giảm → mất niềm tin, UST mất peg sâu hơn (death spiral).

**Câu 48. Bài học từ Terra/UST là gì?**

**Đáp án:** Stablecoin/thuật toán giữ peg có thể thất bại; APY cao không bảo đảm an toàn; phải kiểm tra cơ chế bảo chứng.

**Câu 49. Oracle problem là gì?**

**Đáp án:** Smart contract không tự truy cập dữ liệu ngoài chuỗi; phải dựa vào nguồn dữ liệu được cung cấp và tin cậy.

**Câu 50. Oracle làm nhiệm vụ gì?**

**Đáp án:** Cung cấp dữ liệu ngoài blockchain cho smart contract, ví dụ giá ETH/USD.

**Câu 51. Chainlink hoạt động theo ý tưởng nào?**

**Đáp án:** Mạng oracle gồm nhiều node và nguồn dữ liệu để tổng hợp thông tin, giảm phụ thuộc nguồn duy nhất.

**Câu 52. TWAP là gì?**

**Đáp án:** Time-Weighted Average Price: giá trung bình có trọng số theo thời gian.

**Câu 53. Vì sao TWAP giúp chống thao túng giá?**

**Đáp án:** Một biến động giá ngắn chỉ ảnh hưởng một phần nhỏ của cửa sổ tính trung bình; không loại bỏ thao túng dài hạn.

**Câu 54. Các biện pháp phòng thủ oracle được slide đề xuất là gì?**

**Đáp án:** Nhiều nguồn, TWAP, kiểm tra dữ liệu cũ, giới hạn giá bất thường, circuit breaker.

**Câu 55. Staking là gì?**

**Đáp án:** Khóa/cam kết crypto để hỗ trợ bảo mật PoS và nhận thưởng.

**Câu 56. Liquid staking là gì?**

**Đáp án:** Stake tài sản và nhận token đại diện có thể sử dụng trong DeFi, ví dụ stETH.

**Câu 57. Restaking là gì?**

**Đáp án:** Tái sử dụng tài sản đã stake để bảo mật thêm dịch vụ, ví dụ EigenLayer.

**Câu 58. Rủi ro của restaking là gì?**

**Đáp án:** Slashing chồng lớp và rủi ro bổ sung từ nhiều dịch vụ, smart contract.

**Câu 59. Làm thế nào để đánh giá nguồn lợi suất DeFi?**

**Đáp án:** Kiểm tra nguồn lợi suất: phí swap, lãi vay, staking, doanh thu thực hay token mới phát hành; xem rủi ro và tính bền vững, không chỉ APY.

**Câu 60. ERC-4626 là gì?**

**Đáp án:** Chuẩn Tokenized Vault, giao diện quản lý asset/share và thao tác deposit/mint/withdraw/redeem; không bảo đảm an toàn/lợi nhuận.

## Buổi 11. Scaling, Layer 2 & Zero-Knowledge

*Nguồn: TongHopLyThuyet_Slide11_Kem60CauOnTap.docx, phần lý thuyết và 60 câu hỏi.*

**Câu 1. Scalability trilemma là gì?**

**Đáp án:** Khó tối ưu đồng thời decentralization, security và scalability.

**Câu 2. Tại sao tăng thông lượng blockchain có thể làm giảm tính phi tập trung?**

**Đáp án:** Thông lượng cao hơn có thể đòi hỏi node có phần cứng/băng thông mạnh hơn, giảm số người đủ khả năng vận hành node.

**Câu 3. Tại sao thông lượng Ethereum L1 bị giới hạn?**

**Đáp án:** Full node phải kiểm tra giao dịch và duy trì trạng thái; giới hạn tài nguyên và blockspace.

**Câu 4. Ethereum L1 xử lý khoảng bao nhiêu giao dịch mỗi giây?**

**Đáp án:** Khoảng 15–30 TPS theo bài giảng (không phải số đo hiện tại).

**Câu 5. Khi nhu cầu giao dịch trên L1 tăng mạnh, điều gì xảy ra?**

**Đáp án:** Tắc nghẽn, cạnh tranh blockspace, phí gas tăng.

**Câu 6. Giải pháp mở rộng quan trọng được trình bày trong slide là gì?**

**Đáp án:** Layer 2, đặc biệt Rollup: chuyển xử lý phần lớn giao dịch ra ngoài L1, dùng L1 để xác minh/quyết toán.

**Câu 7. Có những nhóm giải pháp mở rộng blockchain nào?**

**Đáp án:** Cải tiến L1, sidechain, payment channel và rollup.

**Câu 8. Sidechain là gì?**

**Đáp án:** Blockchain riêng kết nối với L1 qua bridge, có validator và cơ chế bảo mật riêng.

**Câu 9. Sidechain khác rollup ở điểm quan trọng nhất nào?**

**Đáp án:** Sidechain có bảo mật/validator riêng; Rollup dựa vào L1 để xác minh, quyết toán và bảo mật theo cơ chế proof/DA.

**Câu 10. Payment channel hoạt động như thế nào?**

**Đáp án:** Khóa tài sản on-chain, trao đổi trạng thái/thanh toán đã ký off-chain nhiều lần, quyết toán cuối hoặc tranh chấp trên chain.

**Câu 11. Lightning Network là ví dụ của mô hình nào?**

**Đáp án:** Payment channel.

**Câu 12. Rollup là gì?**

**Đáp án:** Xử lý giao dịch ngoài L1, gom batch, đăng dữ liệu/thông tin xác minh để L1 kiểm chứng và quyết toán.

**Câu 13. Sequencer trong rollup có chức năng gì?**

**Đáp án:** Nhận, sắp xếp thứ tự và xử lý giao dịch L2.

**Câu 14. Batch là gì?**

**Đáp án:** Nhóm giao dịch được gom lại để giảm chi phí đăng lên L1.

**Câu 15. State root là gì?**

**Đáp án:** Hash 32 byte đại diện/cam kết toàn bộ trạng thái L2 tại thời điểm nhất định.

**Câu 16. Rollup gửi những thông tin quan trọng nào về L1?**

**Đáp án:** Dữ liệu giao dịch/batch, cam kết state root và thông tin hoặc bằng chứng xác minh (tùy rollup).

**Câu 17. Vì sao sequencer tập trung không đồng nghĩa với việc được tùy ý thay đổi số dư người dùng?**

**Đáp án:** L1 kiểm tra state bằng proof/challenge và DA; sequencer có thể trì hoãn/kiểm duyệt nhưng không tự ý tạo state sai hợp lệ nếu cơ chế bảo mật hoạt động.

**Câu 18. Tại sao data availability quan trọng khi sequencer ngừng hoạt động?**

**Đáp án:** Dữ liệu khả dụng cho phép bên khác tái dựng/kiểm tra trạng thái và hỗ trợ khôi phục/rút tiền theo thiết kế khi sequencer ngừng hoạt động.

**Câu 19. Optimistic rollup hoạt động theo nguyên tắc nào?**

**Đáp án:** Tạm coi cập nhật trạng thái hợp lệ, cho phép tranh chấp trong challenge window.

**Câu 20. Fraud proof là gì?**

**Đáp án:** Bằng chứng chỉ ra cập nhật trạng thái sai, dùng trong cơ chế giải quyết tranh chấp Optimistic Rollup.

**Câu 21. Challenge window là gì?**

**Đáp án:** Khoảng thời gian cho phép phản đối trạng thái không hợp lệ.

**Câu 22. Vì sao việc rút tiền từ optimistic rollup về L1 có thể mất khoảng 7 ngày?**

**Đáp án:** Rút qua canonical bridge phải chờ hết challenge window, thường khoảng 7 ngày theo slide.

**Câu 23. ZK rollup sử dụng cơ chế gì để xác minh trạng thái?**

**Đáp án:** Validity proof: bằng chứng mật mã chứng minh cập nhật trạng thái hợp lệ, L1 xác minh.

**Câu 24. So sánh Optimistic rollup và ZK rollup.**

**Đáp án:** Optimistic: fraud proof, challenge window, rút thường chậm; ZK: validity proof, tạo proof phức tạp, rút thường nhanh hơn sau xác minh. Cả hai cần DA.

**Câu 25. Data availability (DA) là gì?**

**Đáp án:** Dữ liệu giao dịch phải sẵn có để người khác kiểm tra và tái dựng trạng thái.

**Câu 26. Tại sao rollup cần DA?**

**Đáp án:** State root chỉ là cam kết, không đủ tái dựng; cần dữ liệu để kiểm tra, phản đối và phục hồi trạng thái.

**Câu 27. EIP-4844 là gì?**

**Đáp án:** Nâng cấp Ethereum cung cấp blob dữ liệu cho rollup với thị trường phí riêng, giúp giảm chi phí DA.

**Câu 28. Blob khác lưu trữ dữ liệu vĩnh viễn như thế nào?**

**Đáp án:** Blob lưu dữ liệu tạm thời (khoảng 18 ngày theo slide); không phải nơi lưu vĩnh viễn.

**Câu 29. Modular blockchain là gì?**

**Đáp án:** Tách bốn chức năng: execution, settlement, consensus và data availability.

**Câu 30. Celestia và EigenDA đóng vai trò gì?**

**Đáp án:** Các hệ thống chuyên cung cấp DA; có thể giảm chi phí nhưng đưa thêm giả định tin cậy.

**Câu 31. Zero-Knowledge Proof (ZKP) là gì?**

**Đáp án:** Zero-Knowledge Proof: chứng minh một mệnh đề đúng mà không tiết lộ witness ngoài thông tin cần thiết.

**Câu 32. Prover, verifier và witness là gì?**

**Đáp án:** Prover tạo proof; verifier kiểm tra; witness là thông tin bí mật làm căn cứ chứng minh.

**Câu 33. Ba tính chất cốt lõi của ZKP là gì?**

**Đáp án:** Completeness, soundness và zero-knowledge.

**Câu 34. Sigma protocol gồm những bước nào?**

**Đáp án:** Commitment → challenge → response.

**Câu 35. Vì sao challenge cần ngẫu nhiên?**

**Đáp án:** Để prover gian lận không thể chuẩn bị trước câu trả lời phù hợp với challenge; bảo vệ soundness.

**Câu 36. Fiat–Shamir transform dùng để làm gì?**

**Đáp án:** Dùng hash dữ liệu công khai và commitment để sinh challenge, chuyển proof tương tác sang không tương tác.

**Câu 37. SNARK là gì?**

**Đáp án:** Succinct Non-interactive Argument of Knowledge: hệ bằng chứng ngắn gọn, không tương tác; một số hệ cần trusted setup.

**Câu 38. STARK là gì?**

**Đáp án:** Scalable Transparent Argument of Knowledge: hệ bằng chứng có khả năng mở rộng, khởi tạo minh bạch, thường dựa trên hash.

**Câu 39. So sánh SNARK và STARK theo slide.**

**Đáp án:** SNARK: proof thường nhỏ, một số cần trusted setup, thường dùng ECC; STARK: proof thường lớn hơn, không cần trusted setup bí mật, chủ yếu dùng hash.

**Câu 40. Trusted setup là gì? Toxic waste là gì?**

**Đáp án:** Trusted setup tạo tham số ban đầu; toxic waste là bí mật cần tiêu hủy, vì giữ lại có thể cho phép giả mạo proof ở một số hệ.

**Câu 41. zkEVM là gì?**

**Đáp án:** EVM tương thích được chứng minh thực thi hợp lệ bằng ZK proof (zkEVM).

**Câu 42. ZK có những ứng dụng nào ngoài việc mở rộng blockchain?**

**Đáp án:** Chứng minh tuổi, bỏ phiếu riêng tư, khả năng thanh toán, zkTLS/zkEmail.

**Câu 43. Blockchain bridge là gì?**

**Đáp án:** Cơ chế chuyển tài sản hoặc thông điệp giữa các blockchain.

**Câu 44. Vì sao bridge là mục tiêu tấn công có rủi ro cao?**

**Đáp án:** Tập trung nhiều tài sản; phụ thuộc smart contract, validator/xác minh thông điệp và tài sản lưu ký.

**Câu 45. Lock–mint bridge hoạt động như thế nào?**

**Đáp án:** Khóa token gốc ở chain A, mint token đại diện ở B; khi quay lại, burn đại diện và unlock token gốc.

**Câu 46. Burn–mint bridge hoạt động như thế nào?**

**Đáp án:** Burn token ở A, mint số tương ứng ở B sau xác minh; không giữ token gốc trong kho khóa như lock–mint.

**Câu 47. Canonical bridge và third-party bridge khác nhau thế nào?**

**Đáp án:** Canonical: cầu chính thức dựa vào cơ chế bảo mật hệ thống; third-party: thêm phụ thuộc bên xác nhận/thanh khoản bên thứ ba.

**Câu 48. Fast withdrawal của optimistic rollup hoạt động như thế nào?**

**Đáp án:** Dịch vụ thanh khoản ứng trước tiền trên L1 để người dùng nhận nhanh, có thể thu phí; giao dịch canonical vẫn phải chờ challenge window.

**Câu 49. Non-EVM blockchain là gì?**

**Đáp án:** Blockchain không dùng EVM làm môi trường thực thi chính.

**Câu 50. Solana và Sealevel có đặc điểm nổi bật gì?**

**Đáp án:** Sealevel cho phép Solana thực hiện song song các giao dịch không xung đột tài khoản/dữ liệu.

**Câu 51. Ngôn ngữ Move có đặc điểm quan trọng nào?**

**Đáp án:** Move quản lý asset dạng resource, không được tùy tiện sao chép hoặc làm mất tài sản theo quy tắc kiểu.

**Câu 52. Aptos và Sui khác nhau ở cách tổ chức trạng thái như thế nào?**

**Đáp án:** Aptos thiên về account-centric; Sui thiên về object-centric, thuận lợi xử lý các đối tượng độc lập song song.

**Câu 53. TON nổi bật với hướng mở rộng nào?**

**Đáp án:** Dynamic sharding (chia nhỏ mạng/trạng thái thành shard để mở rộng).

**Câu 54. Cosmos SDK và IBC có chức năng gì?**

**Đáp án:** Cosmos SDK: bộ công cụ xây app-chain; IBC: giao thức giao tiếp/chuyển dữ liệu và giá trị liên chuỗi.

**Câu 55. L2Beat là gì?**

**Đáp án:** Nền tảng đánh giá L2 về tài sản được bảo vệ, mức độ phi tập trung và rủi ro.

**Câu 56. Phân biệt Stage 0, Stage 1 và Stage 2 theo slide.**

**Đáp án:** Theo slide: Stage 0 còn phụ thuộc đội quản lý; Stage 1 proof hoạt động, giới hạn quyền can thiệp; Stage 2 chủ yếu dựa vào proof, giảm phụ thuộc quản trị.

**Câu 57. Tại sao hai mạng EVM có gasUsed tương đương nhưng phí khác nhau?**

**Đáp án:** Gas fee = gasUsed × gasPrice; gasPrice có thể khác và L2 có thể thêm phí đăng dữ liệu L1.

**Câu 58. Bài thực hành Schnorr ZK proof chứng minh điều gì?**

**Đáp án:** Prover biết bí mật x thỏa y = g^x mod p mà không tiết lộ x.

**Câu 59. Các bước và phương trình của Schnorr proof là gì?**

**Đáp án:** Commit t = g^r mod p; challenge c; response s = r + cx (mod q); verify g^s ≡ t × y^c (mod p).

**Câu 60. Nếu thay s bằng s + 1 trong bài Schnorr thì điều gì xảy ra?**

**Đáp án:** REJECT trong thí nghiệm thông thường vì phương trình xác minh không còn đúng (với tham số nhóm hợp lệ).

## Buổi 12. Applications & Token Economics

*Nguồn: TổngHợpLýThuyết_Slide12.docx, phần lý thuyết và bộ câu hỏi. Bản gốc bỏ qua số 46.*

**Câu 1. NFT là gì? NFT có những ứng dụng nào ngoài đầu cơ?**

**Đáp án:** Token không đồng nhất đại diện đối tượng/quyền riêng biệt; vé, chứng chỉ, danh tính và vật phẩm game.

**Câu 2. Soulbound Token (SBT) là gì? Khác NFT thông thường như thế nào?**

**Đáp án:** Soulbound Token: NFT được khóa chuyển nhượng, phù hợp chứng chỉ/uy tín; NFT thông thường có thể chuyển hoặc bán.

**Câu 3. EIP-5192 dùng để làm gì?**

**Đáp án:** Minimal Soulbound NFTs; mở rộng ERC-721 bằng locked(tokenId) để xác định khóa chuyển nhượng.

**Câu 4. ENS là gì? Danh tính on-chain gồm những yếu tố nào?**

**Đáp án:** Ethereum Name Service: tên dễ nhớ liên kết địa chỉ ví. Identity = Address + Names + Attestations + History.

**Câu 5. GameFi và Play-to-Earn là gì?**

**Đáp án:** GameFi là game kết hợp blockchain/tài sản số; P2E là chơi để kiếm token hoặc tài sản số.

**Câu 6. Faucets và sinks trong nền kinh tế trò chơi là gì?**

**Đáp án:** Faucet đưa token vào lưu thông (thưởng); sink tiêu thụ/loại token khỏi lưu thông (đốt, nâng cấp…).

**Câu 7. Tại sao token SLP của Axie Infinity từng mất giá mạnh?**

**Đáp án:** Thưởng SLP nhiều hơn lượng tiêu thụ để breeding khi nhu cầu giảm, dẫn đến dư cung và áp lực giảm giá.

**Câu 8. Điều kiện nào giúp nền kinh tế GameFi bền vững?**

**Đáp án:** Cân bằng faucet/sink, tạo nhu cầu thực cho token và trò chơi thay vì phụ thuộc thưởng phát hành.

**Câu 9. RWA là gì? Kể tên các tài sản có thể được token hóa.**

**Đáp án:** Real-World Assets: token hóa tài sản thực như vàng, bất động sản, trái phiếu, quỹ và khoản vay.

**Câu 10. Token hóa RWA mang lại những lợi ích nào?**

**Đáp án:** Settlement nhanh/24-7, fractionalization, transparency và composability nếu được phép.

**Câu 11. Stablecoin là gì và có liên hệ gì với RWA?**

**Đáp án:** Stablecoin giữ giá theo peg; fiat-backed stablecoin được hỗ trợ bởi tài sản dự trữ ngoài chuỗi nên có liên hệ RWA.

**Câu 12. Bốn thách thức chính của RWA là gì?**

**Đáp án:** Pháp lý, lưu ký, oracle và KYC/AML.

**Câu 13. BlackRock BUIDL là ví dụ của ứng dụng gì?**

**Đáp án:** Quỹ token hóa (RWA) của BlackRock.

**Câu 14. Tại sao blockchain không thể thay thế hoàn toàn luật pháp trong RWA?**

**Đáp án:** Blockchain chỉ ghi nhận token; quyền sở hữu, quyền đòi tài sản, lưu ký và thực thi quyền phụ thuộc pháp luật/tổ chức ngoài chuỗi.

**Câu 15. DePIN là gì?**

**Đáp án:** Decentralized Physical Infrastructure Networks: thưởng token để khuyến khích cộng đồng cung cấp hạ tầng/tài nguyên vật lý.

**Câu 16. Phân biệt các dự án DePIN tiêu biểu.**

**Đáp án:** Helium: mạng IoT/di động; Filecoin: lưu trữ; Render/Akash: GPU và tài nguyên tính toán.

**Câu 17. Rủi ro kinh tế quan trọng nhất của DePIN là gì?**

**Đáp án:** Phụ thuộc trợ cấp token mà không có khách hàng trả phí; nếu ngừng thưởng, nhà cung cấp có thể rời hệ thống.

**Câu 18. DeSci là gì?**

**Đáp án:** Decentralized Science: tài trợ nghiên cứu qua DAO, quản lý IP-NFT và phản biện mở, ví dụ VitaDAO.

**Câu 19. DAO là gì? Governance token có chức năng gì?**

**Đáp án:** Decentralized Autonomous Organization: thành viên cùng quản trị ngân quỹ/quy tắc qua biểu quyết; governance token trao quyền biểu quyết.

**Câu 20. DAO thường quản trị những vấn đề nào?**

**Đáp án:** Ngân sách, phân bổ thưởng, thông số giao thức, nâng cấp, đề xuất phát triển và các khoản chi theo quyền quản trị.

**Câu 21. Vòng đời một đề xuất DAO diễn ra như thế nào?**

**Đáp án:** Propose → Vote → Queue (Timelock) → Execute.

**Câu 22. Phân biệt proposalThreshold, votingDelay, votingPeriod và quorum.**

**Đáp án:** proposalThreshold: quyền tối thiểu tạo đề xuất; votingDelay: chờ trước bỏ phiếu; votingPeriod: thời gian bỏ phiếu; quorum: mức tham gia tối thiểu.

**Câu 23. Timelock là gì? Tại sao cần timelock?**

**Đáp án:** Khoảng chờ bắt buộc trước thực thi; cho cộng đồng thời gian giám sát/phản ứng với đề xuất nguy hiểm.

**Câu 24. Flash loan governance attack là gì?**

**Đáp án:** Dùng vốn vay ngắn hạn để tạm thời tích lũy quyền biểu quyết và thao túng quản trị; giảm bằng checkpoint, delay, quorum, timelock.

**Câu 25. ERC20Votes checkpoint giúp bảo vệ DAO như thế nào?**

**Đáp án:** Ghi lịch sử voting power theo block/timepoint; dùng snapshot quá khứ để không lấy quyền tạm thời vay ngay lúc biểu quyết.

**Câu 26. Snapshot là gì?**

**Đáp án:** Công cụ bỏ phiếu off-chain bằng chữ ký, không mất gas; kết quả không tự động thực thi on-chain.

**Câu 27. Low turnout capture là gì?**

**Đáp án:** Ít người tham gia bỏ phiếu khiến cá voi/nhóm nhỏ dễ chi phối kết quả.

**Câu 28. Quadratic voting hoạt động theo nguyên tắc nào?**

**Đáp án:** Chi phí n phiếu là n²; hạn chế lợi thế mua thêm phiếu nhưng phải phòng Sybil (nhiều danh tính giả).

**Câu 29. AI × Crypto là gì?**

**Đáp án:** Kết hợp AI với blockchain để thanh toán, mua dịch vụ, thuê GPU, xác minh dữ liệu/nội dung và danh tính.

**Câu 30. Agent wallet là gì? Tại sao cần spending limit?**

**Đáp án:** Ví của AI agent dùng thanh toán tự động; spending limit giới hạn tiền agent được phép chi, giảm thiệt hại nếu lỗi/bị lạm dụng.

**Câu 31. x402 là gì? Liên quan thế nào đến HTTP 402?**

**Đáp án:** Giao thức dùng HTTP 402 Payment Required để yêu cầu và xử lý thanh toán web (ví dụ bằng stablecoin).

**Câu 32. Mô tả một giao dịch thanh toán API bằng x402.**

**Đáp án:** Request API → HTTP 402 yêu cầu thanh toán → agent pay → gửi proof → server xác minh và cấp access.

**Câu 33. Tại sao L2 phù hợp với micropayment?**

**Đáp án:** L2 thường phí thấp và thông lượng cao, giúp giao dịch giá trị nhỏ không bị chi phí L1 lấn át.

**Câu 34. Cần phân biệt ứng dụng AI × Crypto thực tế với ý tưởng còn mang tính suy đoán như thế nào?**

**Đáp án:** Kiểm tra nhu cầu thực, người dùng trả phí, doanh thu, khả năng triển khai và rủi ro; demo/ý tưởng không chứng minh nhu cầu.

**Câu 35. Tokenomics là gì?**

**Đáp án:** Thiết kế và phân tích công dụng, nguồn cung, phân bổ, lịch mở khóa, incentive và cơ chế tích lũy giá trị của token.

**Câu 36. Market Cap là gì? Công thức tính?**

**Đáp án:** Market Cap (MC) = giá token × circulating supply.

**Câu 37. FDV là gì? Công thức tính?**

**Đáp án:** Fully Diluted Valuation (FDV) = giá token × max supply (theo quy ước slide).

**Câu 38. FDV/MC phản ánh điều gì?**

**Đáp án:** FDV/MC = max supply/circulating supply, phản ánh quy mô nguồn cung chưa lưu hành và pha loãng tiềm năng; không dự báo chắc chắn giá.

**Câu 39. Tính Market Cap, FDV và FDV/MC của LEARN token.**

**Đáp án:** **[Cần đối chiếu]** Theo ví dụ trong tài liệu: P=0,10 USD, circulating=70 triệu, max=1 tỷ → MC=7 triệu USD, FDV=100 triệu USD, FDV/MC≈14,29. Tên LEARN không kèm đủ bộ số liệu riêng ngoài ví dụ này.

**Câu 40. Một token có giá $2, cung lưu hành 10 triệu và tổng cung tối đa 100 triệu. Kết quả là bao nhiêu?**

**Đáp án:** MC = 2 × 10 triệu = 20 triệu USD; FDV = 2 × 100 triệu = 200 triệu USD; FDV/MC = 10.

**Câu 41. Token allocation là gì?**

**Đáp án:** Phân chia nguồn cung cho community, team, investors, treasury, liquidity/airdrop…

**Câu 42. Vesting là gì?**

**Đáp án:** Mở khóa/phân phối token theo lịch thời gian thay vì đưa toàn bộ vào lưu thông ngay.

**Câu 43. Cliff là gì?**

**Đáp án:** Khoảng thời gian đầu chưa mở khóa token theo lịch vesting; có thể giải ngân tích lũy khi cliff kết thúc tùy hợp đồng.

**Câu 44. Linear vesting là gì?**

**Đáp án:** Mở khóa đều theo thời gian; lượng mỗi kỳ = phần phân bổ chia số kỳ nếu không có khoản cliff unlock khác.

**Câu 45. Unlock shock là gì?**

**Đáp án:** Lượng token lớn mở khóa cùng lúc, tăng cung có thể bán và áp lực thị trường.

**Câu 47. Token emissions là gì?**

**Đáp án:** Token mới được phát hành (thường làm phần thưởng cho validator/người tham gia).

**Câu 48. Token burn là gì? Fee burn có tác dụng gì?**

**Đáp án:** Burn là loại bỏ token khỏi nguồn cung tồn tại; fee burn dùng phí để đốt token, giảm cung ròng so với không đốt.

**Câu 49. Net inflation là gì?**

**Đáp án:** Tăng cung ròng = lượng phát hành/đưa vào lưu hành trừ lượng loại khỏi lưu hành; tỷ lệ tăng cung = (cung cuối − cung đầu)/cung đầu × 100%, theo quy ước slide.

**Câu 50. Mercenary liquidity là gì?**

**Đáp án:** Thanh khoản đến chỉ vì phần thưởng/APY cao rồi rút đi khi phần thưởng giảm.

**Câu 51. Vì sao APY cao không đồng nghĩa với lợi nhuận thực cao?**

**Đáp án:** APY có thể từ emissions; giá token và pha loãng có thể làm giảm lợi nhuận thực. Ví dụ APY 40%, cung tăng 60% → tỷ trọng sở hữu 1,4/1,6=87,5% ban đầu.

**Câu 52. Nêu ít nhất 5 dấu hiệu cảnh báo tokenomics rủi ro.**

**Đáp án:** FDV/MC cao và cliff ngắn; team/investors phân bổ quá lớn; APY chủ yếu từ phát hành; quyền mint/upgrade không kiểm soát; cam kết lợi nhuận chắc chắn.
