# Blockchain — Lời giải 62 câu tự luận

Lời giải tham khảo cho 62 câu trong file TựLuận_62câu_SV.docx. Câu 1–25: lý thuyết; 26–50: phân tích và vận dụng; 51–62: thiết kế Smart Contract. Giữ nguyên đề gốc, viết lời giải bám yêu cầu. Các phương án thiết kế, tham số minh họa và ví dụ tính bổ sung là đề xuất giải bài, không phải dữ kiện do giảng viên ấn định. Nội dung kỹ thuật được suy luận theo phạm vi đề cương khi slide không đủ hoặc không có; không phải đáp án chính thức. Code ở câu 42 là hàm minh họa, chưa biên dịch/chạy kiểm thử.

## Barem câu 51–62 (1,5 điểm/câu)

| Nội dung | Điểm |
|---|---:|
| Các bên tham gia và mục tiêu nghiệp vụ | 0,2 |
| Quy trình nghiệp vụ | 0,4 |
| Trạng thái Smart Contract | 0,2 |
| Hàm và điều kiện thực thi | 0,3 |
| Dòng tiền/tài sản | 0,2 |
| Rủi ro và bảo mật | 0,2 |
| Tổng | 1,5 |

## Phần 1. Lý thuyết (1–25)

### Câu 1: Trình bày khái niệm Blockchain và giải thích vai trò của block, hash và cơ chế đồng thuận trong việc bảo vệ tính toàn vẹn dữ liệu.

**Lời giải:**

Blockchain là sổ cái phân tán ngang hàng, được bảo vệ bằng mật mã, chỉ thêm dữ liệu và cập nhật theo đồng thuận. Block chứa giao dịch và header; header thường chứa hash block trước. Hash là dấu vân tay dữ liệu: sửa một giao dịch sẽ làm thay đổi hash và phá vỡ liên kết với block tiếp theo. Cơ chế đồng thuận (ví dụ PoW hoặc PoS) giúp node thống nhất lịch sử hợp lệ, làm việc viết lại lịch sử khó khăn. Hash phát hiện sửa đổi; consensus quyết định lịch sử được chấp nhận. Tính bất biến là tính khó thay đổi dưới giả định bảo mật, không phải tuyệt đối.

### Câu 2: Phân biệt Public Key, Private Key và địa chỉ ví Blockchain. Giải thích vai trò của chữ ký số khi gửi giao dịch.

**Lời giải:**

Private key là số bí mật dùng ký giao dịch và phải được giữ kín. Public key được dẫn xuất từ private key (ECC: Q=d·G), dùng xác minh chữ ký. Địa chỉ ví là định danh nhận tài sản được tạo theo quy tắc mạng, thường từ public key. Khi gửi giao dịch, ví ký dữ liệu bằng private key; node xác minh chữ ký và quyền chi tiêu bằng public key hoặc khôi phục người ký. Chữ ký chứng minh quyền kiểm soát khóa và tính toàn vẹn của dữ liệu ký, không tiết lộ private key. Chia sẻ địa chỉ, không chia sẻ private key/seed.

### Câu 3: Giải thích các tính chất quan trọng của hàm băm mật mã và ứng dụng của chúng trong Blockchain.

**Lời giải:**

Hàm băm mật mã ánh xạ dữ liệu có độ dài tùy ý thành digest có độ dài cố định. Tất định: cùng input cho cùng hash. Preimage resistance: biết hash khó tìm input. Second-preimage resistance: biết input khó tìm input khác cùng hash. Collision resistance: khó tìm bất kỳ hai input khác nhau cùng hash; với hash 256 bit, birthday bound khoảng 2^128. Avalanche: sửa một bit đầu vào làm nhiều bit đầu ra thay đổi. Ứng dụng: txid, liên kết prev-hash giữa block, Merkle root, PoW và cam kết dữ liệu. Hash không phải mã hóa có thể giải mã.

### Câu 4: Merkle Tree là gì? Giải thích vai trò của Merkle Root và Merkle Proof trong việc xác minh giao dịch.

**Lời giải:**

Merkle Tree là cây băm: lá là hash giao dịch, nút cha = H(hash trái || hash phải). Bitcoin nhân đôi nút cuối khi lẻ. Merkle root là hash ở gốc, cam kết tập giao dịch và thứ tự. Merkle proof gồm sibling hashes và vị trí trái/phải trên đường từ lá lên gốc. Verifier tính lại root và so với root trong block header đáng tin cậy; nếu khớp, có bằng chứng giao dịch thuộc block. Với 8 lá chỉ cần 3 sibling hash, tổng quát O(log n), hỗ trợ SPV mà không tải cả block. Proof không thay thế kiểm tra tính hợp lệ của header/chain.

### Câu 5: Mô hình UTXO trong Bitcoin là gì? Giải thích cách một giao dịch sử dụng UTXO và tạo ra các đầu ra mới.

**Lời giải:**

UTXO (Unspent Transaction Output) là đầu ra chưa chi tiêu, có giá trị và locking script. Giao dịch tham chiếu UTXO qua outpoint=(txid,vout), cung cấp witness/script để chứng minh quyền chi tiêu. Mỗi input được dùng toàn bộ, tạo các output mới cho người nhận và tiền thối. Phí = tổng input − tổng output. Ví dụ input 0,8 BTC, gửi 0,5 BTC, phí 0,0001 BTC thì tạo output thối 0,2999 BTC. Node kiểm tra chữ ký, UTXO chưa dùng và tổng input đủ; sau xác nhận, input bị loại khỏi UTXO set, output mới được thêm.

### Câu 6: Trình bày nguyên lý hoạt động của Proof of Work và vai trò của nonce, target và difficulty.

**Lời giải:**

PoW yêu cầu miner tìm block header có double-SHA256 diễn giải thành số ≤ target. Miner thử nonce và khi cần thay đổi extraNonce/timestamp để mở rộng không gian tìm kiếm. Target càng nhỏ càng khó tìm hash; difficulty tỷ lệ nghịch target. Bitcoin điều chỉnh sau 2.016 block nhằm giữ thời gian trung bình khoảng 10 phút/block. Node dễ kiểm chứng hash và các quy tắc block. Chuỗi hợp lệ có chainwork lớn nhất được chọn, nên viết lại lịch sử cần làm lại và vượt công việc tích lũy của chuỗi trung thực.

### Câu 7: Phân biệt Externally Owned Account (EOA) và Smart Contract Account trên Ethereum.

**Lời giải:**

EOA (Externally Owned Account) do private key kiểm soát, có address, balance, nonce; gửi giao dịch có chữ ký, thông thường không có logic hợp đồng riêng. Contract account có địa chỉ, balance, code và storage, thực thi logic khi được gọi; không có private key riêng để tự ký giao dịch kiểu EOA. EOA gọi contract qua transaction, contract có thể gọi contract khác. Cả hai có thể giữ ETH/token; state và nonce phụ thuộc từng chain. Lưu ý EIP-7702 cho phép EOA ủy quyền code, nên đây là phân biệt mô hình truyền thống theo bài học.

### Câu 8: Giải thích khái niệm Gas, Gas Limit, Base Fee và Priority Fee trong Ethereum.

**Lời giải:**

Gas đo lượng tài nguyên EVM cần để xử lý. Gas limit của giao dịch là mức gas tối đa người gửi cho phép; hết gas thì thực thi thất bại. Base fee là mức phí cơ sở do giao thức điều chỉnh theo mức sử dụng block, bị burn theo EIP-1559. Priority fee là tip cho proposer. Type-2 đặt maxFeePerGas và maxPriorityFeePerGas; effectiveGasPrice=min(maxFeePerGas, baseFee+maxPriorityFeePerGas). Total fee=gasUsed×effectiveGasPrice; burned=gasUsed×baseFee; tip=total−burned. Ví dụ 21.000 gas, base=8 gwei, tip=2 gwei, trần đủ cao → phí 0,00021 ETH. Giao dịch revert vẫn mất gas đã dùng.

### Câu 9: Phân biệt storage, memory và calldata trong Solidity. Nêu ví dụ sử dụng.

**Lời giải:**

Storage: dữ liệu trạng thái tồn tại giữa các giao dịch, đọc/ghi trên chuỗi, ghi tốn gas; ví dụ mapping(address=>uint256) balances. Memory: vùng tạm thời trong một lần gọi, có thể sửa; ví dụ uint256[] memory tmp = new uint256[](n). Calldata: vùng input chỉ đọc của lời gọi hàm, thường rẻ hơn sao chép sang memory; ví dụ function register(string calldata name) external. Data location đặc biệt quan trọng với reference type. Thay đổi memory không tự cập nhật storage; storage reference có thể thay đổi dữ liệu gốc.

### Câu 10: Giải thích chức năng của require(), revert() và assert() trong Solidity. Nêu tình huống sử dụng từng loại.

**Lời giải:**

require(condition,"reason") kiểm tra đầu vào/điều kiện nghiệp vụ, ví dụ require(amount<=balances[msg.sender]). revert() chủ động dừng và hoàn tác state, có thể dùng custom error như if (bytes(name).length==0) revert EmptyName(). assert(condition) kiểm tra invariant nội bộ mà nếu sai là bug, ví dụ assert(totalAfter==totalBefore) khi chuyển token không mint/burn. Solidity 0.8 phát Panic khi assert sai. Cả ba hoàn tác thay đổi của phạm vi gọi bị revert; gas đã sử dụng vẫn tính, gas còn lại không mặc định bị đốt hết.

### Câu 11: Phân biệt các từ khóa public, private, internal và external trong khai báo hàm Solidity.

**Lời giải:**

public: gọi từ ngoài và trong contract, cũng có thể dùng từ contract kế thừa. external: giao diện gọi từ ngoài, không gọi nội bộ trực tiếp bằng tên (this.f() tạo external call). internal: contract hiện tại và contract kế thừa gọi được, không trực tiếp từ ngoài. private: chỉ contract khai báo truy cập được. Ví dụ transfer external/public, _mint internal, _helper private. private không làm dữ liệu blockchain bí mật; nó giới hạn truy cập ở cấp ngôn ngữ.

### Câu 12: Giải thích sự khác nhau giữa các hàm view, pure và hàm thay đổi trạng thái Blockchain.

**Lời giải:**

view được đọc state nhưng không sửa state, ví dụ balanceOf(address). pure không đọc hoặc sửa state, ví dụ add(uint a,uint b) pure returns(uint). Hàm nonpayable hoặc payable có thể sửa storage/phát event; payable còn nhận native coin. Read off-chain qua eth_call không cần ký transaction và không mất gas thật; nếu gọi view/pure trong transaction vẫn tiêu tốn gas thực thi. Hàm thay đổi state cần transaction thành công để thay đổi được ghi nhận.

### Câu 13: Trình bày vai trò của constructor, modifier và event trong Smart Contract. Cho ví dụ minh họa.

**Lời giải:**

Constructor chạy khi triển khai, dùng khởi tạo state, ví dụ constructor(){ owner=msg.sender; }. Modifier gắn điều kiện chung trước/sau thân hàm, ví dụ modifier onlyOwner(){ require(msg.sender==owner); _; }. Event ghi log vào receipt để frontend/indexer theo dõi, ví dụ event Registered(address indexed who,string name); emit Registered(msg.sender,name);. Log không dùng thay storage cho dữ liệu cần contract truy cập. Với proxy, dùng initializer thay constructor để khởi tạo state proxy.

### Câu 14: Giải thích chức năng của totalSupply(), balanceOf() và transfer() trong chuẩn ERC-20.

**Lời giải:**

totalSupply() trả tổng lượng token tồn tại theo đơn vị cơ sở. balanceOf(account) trả số dư của địa chỉ. transfer(to,amount) chuyển token từ msg.sender sang to nếu đủ số dư và điều kiện hợp lệ, phát Transfer. Ví dụ A có 100 token, gọi transfer(B,30) thì A còn 70, B tăng 30, tổng cung không đổi. Nếu decimals=18 thì 1 token=10^18 đơn vị cơ sở. ERC-20 totalSupply không đồng nhất với circulating supply thị trường.

### Câu 15: Trình bày cơ chế hoạt động của approve(), allowance() và transferFrom() trong ERC-20. Cho ví dụ minh họa.

**Lời giải:**

approve(spender,amount) đặt allowance mà spender có thể chi tiêu thay owner; allowance(owner,spender) đọc quyền còn lại; transferFrom(from,to,amount) do spender gọi để chuyển từ owner, kiểm tra số dư và quyền, giảm allowance theo triển khai thông thường. Ví dụ A approve DEX 100 token; DEX transferFrom(A,pool,60) → A giảm 60, pool tăng 60, allowance còn 40. Approval không tự chuyển token. Giới hạn quyền vừa đủ, kiểm tra spender và revoke quyền không dùng.

### Câu 16: Giải thích chức năng của mint() và burn(). Hai thao tác này ảnh hưởng như thế nào đến tổng nguồn cung token?

**Lời giải:**

Mint tạo token mới: balance người nhận và totalSupply cùng tăng; burn hủy token: balance và totalSupply cùng giảm. Ví dụ tổng cung 1.000, mint 200 rồi burn 50 → 1.150. Với ERC-20, Transfer thường ghi from=zero address khi mint, to=zero address khi burn. Mint phải phân quyền, kiểm tra cap nếu có; burn phải do chủ hoặc bên được cấp quyền thực hiện. Transfer thông thường chỉ đổi chủ sở hữu, không đổi tổng cung.

### Câu 17: So sánh ERC-20, ERC-721 và ERC-1155 về đặc điểm, chức năng và trường hợp sử dụng.

**Lời giải:**

ERC-20: fungible, mỗi địa chỉ có số dư; transfer/approve/transferFrom, phù hợp tiền, điểm thưởng. ERC-721: mỗi tokenId là NFT riêng, ownerOf/tokenURI/safeTransferFrom, phù hợp chứng chỉ, vé, vật phẩm độc bản. ERC-1155: một contract quản lý nhiều id với số lượng từng id, có safeBatchTransferFrom, phù hợp game có vàng đồng nhất và nhiều loại vật phẩm. ERC-1155 có thể biểu diễn cả fungible và NFT; mỗi id không nhất thiết độc bản. Cả ba chuẩn hóa interface để ví/DApp tích hợp.

### Câu 18: Giải thích chức năng của ownerOf(), balanceOf() và tokenURI() trong ERC-721.

**Lời giải:**

ownerOf(tokenId) trả địa chỉ sở hữu NFT cụ thể (revert nếu không tồn tại). balanceOf(owner) trả số NFT của địa chỉ trong contract. tokenURI(tokenId) trả URI metadata (JSON chứa tên, mô tả, hình ảnh/thuộc tính); có thể dùng IPFS hoặc data URI on-chain. Ví dụ A giữ ID 1 và 2 thì ownerOf(1)=A, balanceOf(A)=2. tokenURI(1) dùng hiển thị chứng chỉ; URI không tự chứng minh bản quyền hay quyền pháp lý.

### Câu 19: Phân biệt transferFrom() và safeTransferFrom() trong ERC-721. Vai trò của onERC721Received() là gì?

**Lời giải:**

transferFrom(from,to,tokenId) chuyển NFT khi caller là owner/approved/operator, nhưng không kiểm tra contract nhận có hỗ trợ ERC-721. safeTransferFrom thêm kiểm tra: nếu to có code, gọi onERC721Received(operator,from,tokenId,data), yêu cầu trả selector 0x150b7a02. Nếu không hỗ trợ hoặc callback lỗi, giao dịch revert, NFT không bị chuyển. Điều này hạn chế NFT bị khóa trong hợp đồng không có chức năng lấy ra. Callback là external call nên vẫn cần chú ý reentrancy.

### Câu 20: ERC-4626 Vault là gì? Phân biệt asset và share, đồng thời giải thích chức năng của deposit(), mint(), withdraw() và redeem().

**Lời giải:**

ERC-4626 chuẩn hóa tokenized vault. Asset là token cơ sở (ví dụ USDC), share là ERC-20 đại diện tỷ lệ sở hữu vault. Giá share≈totalAssets/totalSupply (bỏ qua phí và làm tròn). deposit(assets,receiver): gửi số asset xác định, nhận shares tính được. mint(shares,receiver): yêu cầu số shares xác định, trả asset cần thiết. withdraw(assets,receiver,owner): rút lượng asset xác định, burn shares cần thiết. redeem(shares,receiver,owner): burn shares xác định để nhận asset. Khi vault có lời, tài sản trên mỗi share có thể tăng; chuẩn không đảm bảo an toàn hay lợi nhuận.

### Câu 21: Reentrancy là gì? Trình bày nguyên nhân, hậu quả và nguyên tắc Checks–Effects–Interactions để phòng tránh.

**Lời giải:**

Reentrancy là việc contract bên ngoài được gọi lại hàm trong khi lần gọi trước chưa hoàn tất, thường khi chuyển ETH trước cập nhật số dư. Hậu quả: rút nhiều lần dựa vào state cũ, làm cạn quỹ hoặc phá invariant. CEI: Checks kiểm tra quyền/số dư; Effects cập nhật state trước (balances[msg.sender]=0); Interactions chuyển ETH cuối cùng và kiểm tra thành công. Dùng thêm nonReentrant, mô hình pull payment, test callback và invariant. Sự cố The DAO 2016 là ví dụ.

### Câu 22: Giải thích Access Control trong Smart Contract. So sánh Ownable và AccessControl của OpenZeppelin.

**Lời giải:**

Access control giới hạn ai có quyền gọi hàm nhạy cảm (mint, withdraw, upgrade, deregister). Ownable: một owner, onlyOwner, đơn giản cho hợp đồng nhỏ. AccessControl: nhiều role như MINTER_ROLE, PAUSER_ROLE, DEFAULT_ADMIN_ROLE, cấp/thu hồi quyền theo chức năng; thích hợp phân quyền phức tạp. Nguyên tắc least privilege, kiểm tra msg.sender/role, bảo vệ initializer, dùng multisig/timelock cho quyền lớn. Không dùng tx.origin để xác thực quyền.

### Câu 23: Trình bày kiến trúc cơ bản của một DApp gồm Frontend, Wallet, RPC và Smart Contract.

**Lời giải:**

Frontend hiển thị dữ liệu và tạo yêu cầu giao dịch bằng ABI/address. Wallet giữ khóa, kết nối mạng, ký message/transaction, không đưa khóa cho frontend. RPC là giao diện node đọc state (eth_call, eth_getBalance) và gửi transaction đã ký. Smart contract thực thi nghiệp vụ, lưu state và event on-chain. Quy trình: kết nối ví, xác minh chain, đọc state → chuẩn bị/simulate write → wallet ký → RPC gửi → nhận hash → chờ receipt thành công → đọc lại state/cập nhật UI. Indexer là thành phần tùy chọn khi truy vấn lịch sử lớn.

### Câu 24: AMM và Liquidity Pool là gì? Giải thích nguyên lý hoạt động của mô hình constant product x × y = k.

**Lời giải:**

AMM định giá và đổi token bằng smart contract dựa trên dự trữ pool, không cần order book. Liquidity pool giữ x token X, y token Y do LP cung cấp. Constant product x·y=k (mô hình bỏ phí); giá spot X theo Y=y/x. Khi đưa Δx vào, y'=k/(x+Δx), lượng Y nhận=y−y'. Ví dụ x=100,y=300, thêm 10 X → y'=272,73, nhận 27,27 Y. Giao dịch thay đổi tỷ lệ dự trữ, gây price impact. Phí 0,3%: Δx hiệu dụng=0,997Δx; LP có thể nhận phí nhưng chịu IL.

### Câu 25: Phân biệt Layer 1 và Layer 2. Giải thích mục tiêu của Rollup trong việc mở rộng Blockchain.

**Lời giải:**

Layer 1 là blockchain nền tảng, có consensus, xử lý và bảo mật giao dịch (Bitcoin, Ethereum). Layer 2 xử lý phần lớn giao dịch ngoài L1, giảm phí và tăng thông lượng, dùng L1 xác minh/quyết toán. Rollup nhận/sắp xếp giao dịch bằng sequencer, gom batch, tạo state root và đăng dữ liệu/bằng chứng về L1. Optimistic dùng cơ chế fraud proof/challenge window, ZK dùng validity proof. Data availability cho phép kiểm chứng/khôi phục state. Sidechain có validator riêng nên không kế thừa bảo mật L1 giống rollup.

## Phần 2. Phân tích và vận dụng (26–50)

### Câu 26: Một ví sử dụng lại cùng nonce ECDSA khi ký hai thông điệp khác nhau. Phân tích rủi ro đối với private key và đề xuất biện pháp phòng tránh.

**Lời giải:**

Với ECDSA, s=k⁻¹(z+r·d) mod n. Dùng lại nonce k cho hai hash z1,z2 khác nhau làm hai chữ ký có cùng r; từ hai phương trình có thể loại d, khôi phục k và sau đó suy ra d. Điều này phá vỡ bí mật private key, cho phép giả mạo chữ ký và mất quyền kiểm soát tài sản. Phòng bằng RFC 6979 (nonce tất định từ khóa riêng và hash thông điệp), thư viện mật mã đã kiểm thử, CSPRNG nếu dùng nonce ngẫu nhiên; không tái sử dụng nonce. Nếu nghi khóa bị lộ, chuyển tài sản sang khóa mới an toàn và ngừng sử dụng khóa cũ. Đây là nonce ký ECDSA, khác transaction nonce Ethereum.

### Câu 27: Một giao dịch Bitcoin sử dụng hai UTXO làm đầu vào để thanh toán cho người nhận. Hãy giải thích cách xác định output nhận tiền, output tiền thối và phí giao dịch, đồng thời mô tả cách tránh double spending.

**Lời giải:**

Gọi UTXO đầu vào có giá trị a,b; số gửi P, phí F. Tổng input=a+b; output người nhận=P; output tiền thối=a+b−P−F nếu dương và đủ điều kiện dust. Phí=Σinput−Σoutput, không cần output phí riêng. Ví dụ a=0,4, b=0,3, P=0,5, F=0,0001 BTC → thối 0,1999 BTC. Node kiểm tra outpoint tồn tại và chưa chi tiêu, chữ ký/script hợp lệ, không lặp input và không tạo tiền vượt input. Consensus chọn chuỗi hợp lệ; khi xác nhận, hai UTXO cũ bị tiêu, output mới vào UTXO set. Nhiều xác nhận giảm rủi ro reorg/double spending.

### Câu 28: So sánh Proof of Work, Proof of Stake và cơ chế đồng thuận BFT về khả năng chống tấn công, finality, chi phí vận hành và mức độ phi tập trung.

**Lời giải:**

PoW: quyền ảnh hưởng theo hashrate, chi phí máy/điện cao; chống Sybil bằng work, tấn công đa số cần tài nguyên lớn, finality xác suất, tham gia mở nhưng pool có thể tập trung. PoS: validator cam kết stake, nhận thưởng và có thể bị slashing; chi phí điện thấp hơn PoW nhưng cần vốn, tập trung stake là rủi ro; finality tùy giao thức (Ethereum có finality kinh tế với quorum). BFT cổ điển như PBFT: tập validator bỏ phiếu, N≥3f+1 để chịu f Byzantine, finality xác định khi đủ quorum và điều kiện an toàn; giao tiếp thường O(n²), khó mở rộng validator. Lưu ý PoS là cơ chế chọn/quy trách nhiệm validator, BFT là họ giao thức đồng thuận; chúng có thể kết hợp, không loại trừ nhau. So sánh phi tập trung phụ thuộc thiết kế/ phân bố quyền thực tế.

### Câu 29: Một giao dịch Ethereum bị revert sau khi thực hiện nhiều bước tính toán. Hãy phân tích sự thay đổi của state, event log, nonce và phí gas sau giao dịch.

**Lời giải:**

Nếu một transaction Ethereum đã được đưa vào block và thực thi thất bại, mọi thay đổi state do thực thi (storage, chuyển value, mint/burn) bị hoàn tác; event log phát trong phạm vi revert bị loại. Nonce của EOA gửi vẫn tăng 1 vì transaction đã được đưa vào chain. Người gửi trả gas thực tế đã dùng, kể cả công việc trước lỗi; REVERT hoàn trả phần gas chưa dùng, còn out-of-gas tiêu hết phần gas được cấp cho phạm vi đó. Receipt status=0 (reverted). Ví dụ giá trị chuyển bị revert, nhưng balance người gửi vẫn giảm do phí; giao dịch chưa được đưa vào block thì khác, nonce/phí chưa bị ghi nhận.

### Câu 30: Phân tích sự khác nhau giữa call(), delegatecall() và staticcall(). Giải thích ngữ cảnh thực thi, storage và rủi ro bảo mật của từng cơ chế.

**Lời giải:**

call: chạy code đích trên storage của đích, msg.sender tại đích là contract gọi, msg.value có thể được truyền; rủi ro callback/reentrancy, cần kiểm tra bool success. delegatecall: chạy code đích trong context/storage/address của contract gọi, giữ msg.sender và msg.value của lời gọi gốc; dùng proxy, rủi ro code độc hại hoặc storage collision. staticcall: chạy code đích trong context đích nhưng cấm thay đổi state và log, không truyền value; phù hợp đọc, vẫn có rủi ro dữ liệu sai, revert hoặc read-only reentrancy. Low-level call trả (success,returndata); kiểm tra kết quả, giới hạn quyền và không delegatecall tới code không đáng tin.

### Câu 31: Một Smart Contract sử dụng vòng lặp duyệt toàn bộ danh sách người dùng để trả thưởng. Phân tích nguy cơ vượt Gas Limit và đề xuất phương án thiết kế thay thế.

**Lời giải:**

Vòng lặp qua N người có chi phí O(N); khi N lớn, gas cần có thể vượt block gas limit, khiến hàm trả thưởng không thể hoàn tất. Một người nhận revert cũng có thể làm hỏng toàn bộ batch. Giải pháp ưu tiên pull-over-push: lưu reward entitlement, mỗi user gọi claimReward() riêng; checks quyền/số chưa nhận, effects đánh dấu đã nhận, interactions chuyển token. Có thể xử lý batch giới hạn kích thước và lưu cursor, hoặc Merkle root cho phân phối lớn (người dùng claim bằng proof). Kiểm thử dữ liệu lớn, không trả trùng, đủ quỹ, dùng SafeERC20/nonReentrant.

### Câu 32: Một người dùng đã approve 1.000 token cho DEX. Hãy phân tích rủi ro khi DEX bị tấn công, cơ chế allowance và các biện pháp giới hạn thiệt hại.

**Lời giải:**

Approval 1.000 không chuyển tiền ngay mà cho spender quyền gọi transferFrom trong giới hạn allowance còn lại và balance. Nếu DEX/spender bị chiếm quyền hoặc logic bị khai thác, số token có thể bị lấy tối đa min(balance, allowance còn lại); nếu allowance vẫn tồn tại, token nạp sau cũng có thể chịu rủi ro. Ví dụ đã swap 300 thì quyền thường còn 700. Giảm thiệt hại bằng approve vừa đủ cho mỗi lần, tránh vô hạn, kiểm tra địa chỉ router, revoke khi không dùng, theo dõi Approval/Transfer; nếu nghi sự cố, dùng công cụ tin cậy để thu hồi quyền. Revoke chỉ có tác dụng khi được xác nhận, không hoàn lại giao dịch đã mất.

### Câu 33: Phân tích approve race condition khi thay đổi allowance từ 100 lên 200 token. Mô tả tình huống front-running và cách giảm thiểu rủi ro.

**Lời giải:**

ERC-20 approve đặt lại allowance, không cộng/trừ. Nếu spender thấy owner đang đổi từ 100 lên 200, spender có thể dùng 100 trước khi giao dịch approve được xác nhận, sau đó quyền được đặt thành 200 và có thể dùng tiếp; tổng có thể lên 300 nếu đủ balance. Giảm rủi ro bằng đặt allowance=0, chờ xác nhận, kiểm tra số đã chi rồi cấp mới theo nhu cầu; dùng hàm tăng/giảm allowance nếu token hỗ trợ, hoặc cấp quyền đúng một giao dịch. Không thể thu hồi hồi tố quyền đã bị sử dụng trước đó; approve zero-first chỉ giảm race nếu kiểm tra kết quả trung gian.

### Câu 34: Trình bày quy trình hoạt động của EIP-2612 Permit. Giải thích vai trò của chữ ký EIP-712, nonce, deadline, chainId và verifying contract.

**Lời giải:**

Owner ký typed data EIP-712 gồm owner, spender, value, nonce, deadline. Domain separator gắn name/version, chainId và verifyingContract để phân biệt chain/hợp đồng. Relayer hoặc DEX gửi permit(owner,spender,value,deadline,v,r,s), contract kiểm tra deadline, nonce hiện tại, chữ ký của owner và domain; thành công đặt allowance, tăng nonce, phát Approval. Nonce chống dùng lại chữ ký; deadline giới hạn thời gian; chainId và verifyingContract chống replay qua domain khác. Sau permit, spender dùng transferFrom. Người ký không cần trả gas cho chữ ký off-chain, nhưng giao dịch permit on-chain vẫn tốn gas do người gửi trả.

### Câu 35: Một NFT được gửi bằng transferFrom() đến hợp đồng không hỗ trợ nhận NFT. Phân tích rủi ro và giải thích cách safeTransferFrom() kết hợp onERC721Received() để xử lý.

**Lời giải:**

transferFrom có thể chuyển NFT tới contract không có chức năng tiếp nhận/rút NFT; ownership đã đổi nhưng NFT có thể mắc kẹt. safeTransferFrom kiểm tra nếu địa chỉ nhận có code thì gọi onERC721Received và yêu cầu trả selector chuẩn; nếu không trả đúng hoặc revert, giao dịch bị hoàn tác và owner vẫn giữ NFT. Ví dụ gửi chứng chỉ ID 5 đến contract không hỗ trợ ERC-721 Receiver: transferFrom có thể thành công, safeTransferFrom phải revert. Kiểm tra người nhận và bảo vệ callback bằng CEI/guard khi cần. Không coi safeTransferFrom là bảo đảm contract nhận luôn đáng tin.

### Câu 36: Thiết kế hệ thống chứng chỉ sinh viên dưới dạng NFT không chuyển nhượng. Lựa chọn chuẩn phù hợp, mô tả quyền mint, cơ chế khóa token và lưu trữ metadata.

**Lời giải:**

Dùng ERC-721 kết hợp EIP-5192 (Minimal Soulbound NFT). Trường nắm MINTER_ROLE; mỗi chứng chỉ có tokenId duy nhất, owner là địa chỉ sinh viên; kiểm tra hồ sơ trước mint, ngăn cấp trùng mã chứng chỉ. locked(tokenId)=true; chặn mọi chuyển từ địa chỉ khác zero sang địa chỉ khác zero, cho phép mint và burn/revoke theo chính sách. Metadata chứa mã chứng chỉ, đơn vị cấp, ngày/loại chứng nhận, hash tài liệu; không đưa điểm/ngày sinh hoặc dữ liệu nhạy cảm thô lên chain. tokenURI có thể là JSON on-chain hoặc IPFS được pin; lưu dữ liệu riêng off-chain, xác minh hash. Hàm issue, verify, revoke; event phát hành/thu hồi. Có cơ chế thu hồi và cấp lại sau xác minh danh tính khi mất ví, không cho mua bán chứng chỉ.

### Câu 37: Một trò chơi Blockchain có 1.000 loại vật phẩm, mỗi loại có số lượng khác nhau. Hãy đề xuất kiến trúc token, giải thích cách mint, chuyển theo lô và quản lý quyền sở hữu.

**Lời giải:**

Dùng ERC-1155, mỗi item loại i∈[1,1000] có một id và số lượng, quản lý balanceOf(owner,id). Vật phẩm độc bản đặt supply 1; đồng nhất mint nhiều đơn vị cùng id. MINTER_ROLE gọi mint/mintBatch(to,ids,amounts,data) theo quy tắc game, giới hạn supply nếu có. Người chơi dùng safeTransferFrom hoặc safeBatchTransferFrom(from,to,ids,amounts,data), kiểm tra owner/operator và số dư; setApprovalForAll cấp quyền operator. Metadata uri(id) mô tả loại vật phẩm. ERC-1155 tiết kiệm triển khai và batch so với nhiều contract; kiểm tra độ dài mảng, receiver callback và quyền mint, tránh cấp approval quá rộng.

### Câu 38: Phân tích cơ chế Proxy Upgradeability dựa trên delegatecall(). Giải thích vai trò của proxy, implementation, storage layout và initializer.

**Lời giải:**

Proxy có địa chỉ cố định, giữ storage và chuyển lời gọi tới implementation bằng delegatecall. Implementation chứa logic; chạy trong context proxy, ghi state của proxy, giữ msg.sender/msg.value. Khi upgrade, admin thay địa chỉ implementation, người dùng vẫn tương tác cùng proxy và dữ liệu giữ nguyên nếu layout tương thích. Constructor của implementation không khởi tạo proxy; cần initialize() chỉ một lần, bảo vệ initializer. Dùng chuẩn slot proxy (ví dụ EIP-1967) để tránh xung đột, hạn chế quyền upgrade bằng multisig/timelock; validate storage layout và test trước khi thay code. Rủi ro: upgrade độc hại, uninitialized proxy và storage collision.

### Câu 39: Một hợp đồng proxy được nâng cấp nhưng phiên bản implementation mới thay đổi thứ tự các biến storage. Phân tích hậu quả và đề xuất quy trình nâng cấp an toàn.

**Lời giải:**

Delegatecall đọc storage theo slot đã biên dịch trong implementation. Ví dụ V1 có owner ở slot 0, totalSupply ở slot 1; V2 đảo vị trí khiến code đọc totalSupply thành owner hoặc ngược lại, gây sai số dư, mất quyền hay hỏng state. Không đổi thứ tự/kiểu biến đã tồn tại, thêm biến cuối layout phù hợp hoặc dùng namespaced storage; chú ý cả kế thừa. Quy trình: lưu layout V1, so sánh layout V2 bằng công cụ kiểm tra, viết test upgrade trên bản sao state, kiểm tra invariant/quyền/số dư, review/audit, multisig/timelock, upgrade và xác minh state sau đó. Reinitializer chỉ cho phần state mới nếu cần; không chạy lại initialize cũ. Rollback logic không đảm bảo khôi phục state đã bị ghi sai.

### Câu 40: Một ERC-4626 Vault có 1.000 USDC và 1.000 shares. Sau khi tạo lợi nhuận, tổng tài sản tăng lên 1.200 USDC. Hãy tính giá trị mỗi share, giá trị 100 shares và giải thích sự khác nhau giữa withdraw() và redeem(). Bỏ qua phí và làm tròn.

**Lời giải:**

Ban đầu totalAssets=1.000 USDC, totalShares=1.000, mỗi share=1 USDC. Sau lợi nhuận: price=1.200/1.000=1,2 USDC/share. 100 shares=100×1,2=120 USDC. redeem(100,receiver,owner) burn đúng 100 shares và trả 120 USDC. withdraw(120,receiver,owner) yêu cầu nhận đúng 120 USDC và burn 120/1,2=100 shares. Nếu withdraw(100 USDC) thì cần 83,333… shares khi bỏ qua làm tròn. Withdraw cố định assets, redeem cố định shares. Trong triển khai thực tế phải áp dụng rounding/fee theo chuẩn và kiểm tra thanh khoản.

### Câu 41: Phân tích rủi ro inflation attack hoặc donation attack đối với ERC-4626 Vault khi tổng tài sản và tổng shares còn rất nhỏ. Đề xuất biện pháp phòng tránh.

**Lời giải:**

Khi vault mới có rất ít assets/shares, công thức chuyển đổi shares≈floor(assetsIn×totalShares/totalAssets) nhạy với việc tài sản được gửi trực tiếp vào vault mà không mint shares. Donation làm tăng mẫu số/giá share; người gửi sau có thể nhận rất ít hoặc 0 shares do làm tròn, trong khi người đang giữ shares hưởng phần tài sản tăng. Rủi ro tập trung ở vault mới và deposit nhỏ. Phòng bằng virtual assets/virtual shares với decimals offset (OZ), seed liquidity an toàn, yêu cầu minSharesOut hoặc revert khi shares=0, kiểm tra preview và giới hạn slippage, kiểm thử deposit đầu tiên/donation/làm tròn. Không giả định direct transfer luôn có thể bị chặn.

### Câu 42: Cho một hàm withdraw() chuyển ETH bằng call() trước khi cập nhật balances[msg.sender]. Hãy chỉ ra lỗ hổng, mô tả luồng tấn công reentrancy và viết lại hàm theo nguyên tắc CEI.

**Lời giải:**

Lỗ hổng: withdraw gọi bên nhận khi balances[msg.sender] chưa giảm; nếu receiver là contract, callback có thể tái nhập và thấy số dư cũ, gây rút nhiều lần. Sửa theo CEI: kiểm tra balance, đặt về 0, sau đó chuyển tiền, kiểm tra kết quả. Ví dụ (giả định contract kế thừa OpenZeppelin ReentrancyGuard và có mapping balances):

```solidity
function withdraw() external nonReentrant {
    uint256 bal = balances[msg.sender];
    require(bal > 0, "No balance");
    balances[msg.sender] = 0;
    (bool ok, ) = msg.sender.call{value: bal}("");
    require(ok, "Transfer failed");
}
```

Nếu call lỗi, require revert và khôi phục số dư; guard chặn tái nhập. Test hợp đồng nhận có callback: không thể rút quá số dư đã gửi; test thành công bình thường và lỗi chuyển tiền. Đây là đoạn hàm minh họa theo slide 8, không phải contract độc lập.

### Câu 43: Một hợp đồng sử dụng require(tx.origin == owner) để bảo vệ hàm chuyển tiền. Hãy phân tích cách hợp đồng trung gian độc hại có thể lợi dụng điều kiện này và đề xuất cách sửa.

**Lời giải:**

Trong một transaction do owner khởi tạo, tx.origin luôn là owner dù lời gọi tới contract đích được thực hiện qua contract trung gian. Nếu owner tương tác với hợp đồng độc hại, nó có thể gọi hàm chuyển tiền; require(tx.origin==owner) vẫn thỏa, mặc dù caller thực tế không được phép. Sửa require(msg.sender==owner) hoặc onlyOwner/role phù hợp, vì msg.sender là caller trực tiếp. Với multisig/smart account, cấp quyền đúng địa chỉ contract quản trị, không cố ép tx.origin. Kiểm thử một contract trung gian không có quyền: gọi phải revert.

### Câu 44: Thiết kế bộ kiểm thử bảo mật cho EtherBank, bao gồm unit test, fuzz test và invariant test. Xác định ít nhất ba thuộc tính an toàn cần kiểm tra.

**Lời giải:**

Unit tests: deposit tăng balance đúng; withdraw hợp lệ trả đúng ETH và giảm balance; rút quá số dư/không có balance revert; người không phải owner không đổi owner; receiver cố tái nhập không rút quá quyền; transfer thất bại khôi phục state. Fuzz tests: thay đổi số tiền, signer, thứ tự deposit/withdraw, đầu vào biên; đối chiếu với mô hình sổ cái. Invariant tests: chạy chuỗi thao tác ngẫu nhiên, kiểm tra sau mỗi bước: (1) tổng nghĩa vụ balances ≤ ETH thực tế (bằng nhau trong lab không có ETH gửi cưỡng bức); (2) số tiền rút lũy kế của mỗi người không vượt số tiền gửi lũy kế; (3) quyền owner chỉ đổi theo hàm có phân quyền; (4) tổng số dư không âm và không tạo quyền rút mới trái phép. Chạy Slither, test vá CEI/nonReentrant; chỉ thử trên local/testnet được phép.

### Câu 45 (Khó – DeFi): Một giao thức cho vay sử dụng giá spot từ một AMM có thanh khoản thấp. Phân tích cách flash loan có thể được sử dụng để thao túng giá và đề xuất cơ chế oracle an toàn hơn.

**Lời giải:**

AMM thanh khoản thấp có giá spot=y/x rất nhạy với biến động dự trữ. Nếu lending dùng duy nhất giá đó, vốn vay flash loan có thể làm giá tài sản thế chấp sai lệch tạm thời, dẫn tới hạn mức vay quá cao hoặc thanh lý sai trước khi giá trở lại bình thường. Flash loan làm rủi ro trầm trọng vì vốn lớn chỉ cần tồn tại trong một transaction; bản thân flash loan không phải lỗ hổng. Giải pháp: oracle độc lập đa nguồn như Chainlink, TWAP cửa sổ đủ dài, kiểm tra độ mới/decimals/độ lệch giá, thanh khoản tối thiểu và circuit breaker; giới hạn LTV và borrow cap thận trọng. Khi dữ liệu bất thường, dừng borrow/liquidation nhạy cảm theo quy tắc an toàn. Không dùng giá spot một pool nhỏ để xác định quyền vay.

### Câu 46: Một người dùng cung cấp thanh khoản cho pool ETH/USDC. Khi giá ETH tăng mạnh, hãy giải thích cơ chế tái cân bằng của AMM và phân tích nguyên nhân gây impermanent loss.

**Lời giải:**

AMM 50/50 x·y=k định giá ETH bằng y/x. Khi ETH tăng giá ngoài thị trường, arbitrageur mua ETH trong pool để đưa giá pool về tương quan mới: x ETH giảm, y USDC tăng. LP nắm ít ETH hơn so với HODL nên không hưởng toàn bộ mức tăng giá. Ví dụ ban đầu 1 ETH=1.000 USDC và 1.000 USDC, giá ETH tăng 4 lần. Bỏ qua phí, pool cân bằng với 0,5 ETH và 2.000 USDC, giá trị 4.000 USD; HODL=5.000 USD. IL=(4.000−5.000)/5.000=−20%; công thức IL=2√r/(1+r)−1. IL là mức kém hơn HODL, không nhất thiết lỗ tuyệt đối; phí swap có thể bù, nếu giá quay về ban đầu IL theo mô hình giảm về 0.

### Câu 47: Phân tích một kịch bản sandwich attack trên DEX. Giải thích vai trò của slippage, thứ tự giao dịch và các biện pháp bảo vệ người dùng.

**Lời giải:**

Sandwich attack là dạng MEV dựa trên thứ tự giao dịch: một giao dịch được đặt trước lệnh swap nạn nhân làm giá trở nên bất lợi, và giao dịch sau lệnh nạn nhân tận dụng chênh lệch giá. Slippage tolerance quá rộng và pool ít thanh khoản làm người dùng dễ nhận ít token hơn dự kiến. Nếu kết quả thấp hơn amountOutMin, giao dịch nạn nhân nên revert. Phòng bằng slippage/deadline hợp lý, chọn thanh khoản đủ sâu, private/protected transaction submission hoặc cơ chế batch auction, kiểm tra quote và price impact. Slippage quá thấp cũng có thể khiến giao dịch thất bại khi thị trường biến động bình thường. MEV không đồng nghĩa mọi arbitrage đều là tấn công.

### Câu 48: Thiết kế DApp phát hành ERC-20 và NFT chứng nhận. Mô tả quy trình từ kết nối ví, đọc dữ liệu, ký giao dịch, gửi RPC đến kiểm tra transaction receipt và cập nhật giao diện.

**Lời giải:**

Frontend dùng ABI/address của ERC-20 và NFT chứng nhận (ERC-721/SBT nếu cần). Kết nối wallet qua EIP-1193/wagmi, lấy account và xác minh chain ID. Read balanceOf, totalSupply, ownerOf/tokenURI qua publicClient.readContract/eth_call. Với issue/mint, kiểm tra input/role, simulateContract, tạo request rồi wallet ký và gửi writeContract qua RPC; không đưa private key lên frontend. Nhận hash, hiển thị pending; chờ receipt, nếu success đọc lại state và event Transfer/Issued, cập nhật UI; nếu revert hiển thị lỗi, không cộng số dư. Event/indexer hỗ trợ tra lịch sử; giới hạn quyền mint, bảo vệ metadata riêng tư và kiểm tra đúng contract/network.

### Câu 49: Phân tích quy trình thực hiện UserOperation trong ERC-4337. Giải thích vai trò của Smart Account, Bundler, EntryPoint và Paymaster; so sánh với giao dịch EOA truyền thống.

**Lời giải:**

ERC-4337 dùng Smart Account thực hiện logic xác thực và hành động tùy chỉnh. Người dùng tạo/ký UserOperation chứa sender, nonce, callData, gas, chữ ký và thông tin paymaster nếu có. Bundler thu thập, mô phỏng/kiểm tra rồi gửi transaction gọi EntryPoint.handleOps. EntryPoint điều phối validateUserOp, xác minh paymaster nếu có, thực thi account call, tính phí và hoàn trả bundler. Paymaster có thể tài trợ gas hoặc tính phí theo chính sách; không phải mọi UserOperation đều gasless. EOA truyền thống ký transaction trực tiếp, nonce và chữ ký theo giao thức, thường tự trả native gas; smart account có thể batch, recovery, session key, tài trợ gas tùy code. Rủi ro validation, module/upgrade, paymaster/bundler; cần chống replay và kiểm tra quyền.

### Câu 50: So sánh Optimistic Rollup và ZK Rollup về xác minh trạng thái, fraud proof hoặc validity proof, thời gian rút tài sản, Data Availability và các rủi ro bảo mật.

**Lời giải:**

Optimistic Rollup xử lý ngoài L1, đăng batch/state commitment, giả định hợp lệ và cho challenge bằng fraud proof; rút qua canonical bridge thường chờ khoảng 7 ngày. ZK Rollup đăng validity proof chứng minh state transition đúng, L1 xác minh; rút thường nhanh hơn sau proof nhưng prover phức tạp/tốn tài nguyên. Cả hai cần Data Availability để bên khác tái dựng và kiểm tra state; state root riêng lẻ không đủ. Rủi ro chung: sequencer tập trung/censorship, bridge, quyền upgrade và DA. Optimistic phụ thuộc cơ chế tranh chấp và có bên theo dõi; ZK phụ thuộc soundness, verifier/circuit và setup nếu có. Fast withdrawal có thể dùng thanh khoản bên thứ ba nhưng không bỏ challenge; Validium lưu DA ngoài L1 nên có giả định khác.

## Phần 3. Thiết kế Smart Contract (51–62)

### Câu 51: Thiết kế Smart Contract thanh toán ký quỹ (Escrow)

Một sàn thương mại điện tử muốn giữ tiền của người mua cho đến khi hàng hóa được giao thành công. Hãy thiết kế quy trình Smart Contract từ lúc đặt hàng, ký quỹ, xác nhận giao hàng, giải ngân cho người bán đến hoàn tiền hoặc giải quyết tranh chấp.

(Yêu cầu: Xác định các bên tham gia, trạng thái đơn hàng, hàm chính, điều kiện chuyển tiền và xử lý tranh chấp)

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Người mua, người bán, nền tảng/trọng tài, đơn vị giao hàng nếu có. Mục tiêu giữ tiền ký quỹ đến khi giao hàng được xác nhận, bảo vệ hai bên.

**2. Quy trình nghiệp vụ (0,4đ):** Buyer tạo order với seller, stablecoin, giá, deadline và điều kiện giao; approve và fund đủ giá trị → seller giao hàng và nộp hash chứng từ → buyer xác nhận nhận hàng → release cho seller. Nếu giao không đúng hạn/chất lượng, buyer mở dispute; trọng tài kiểm tra chứng từ, quyết định trả seller, hoàn buyer hoặc chia theo thỏa thuận. Nếu quá hạn phản hồi, áp dụng timeout đã thỏa thuận, không tự coi hàng đã giao khi thiếu bằng chứng.

**3. Trạng thái (0,2đ):** Created → Funded → Shipped → Delivered/Confirmed → Released; nhánh Disputed → Released/Refunded/Settled; Created/Funded có thể Cancelled/Refunded theo hạn. Trạng thái cuối không quay lại.

**4. Hàm và điều kiện (0,3đ):** createOrder(seller,amount,deadline); fund(id) chỉ buyer, Created, đúng tiền; markShipped(id,proofHash) chỉ seller, Funded; confirmDelivery(id) chỉ buyer, Shipped; release(id) chỉ khi Confirmed; openDispute(id) đúng bên và hạn; resolve(id,buyerAmount,sellerAmount) chỉ trọng tài, Disputed, tổng không vượt escrow; refundExpired(id) theo điều kiện đã định. Event từng bước; lưu paid/refunded để chống lặp.

**5. Dòng tiền (0,2đ):** Buyer → Escrow (transferFrom), tiền khóa theo orderId → seller khi release hoặc buyer khi refund; nếu phân chia, tổng giải ngân=tiền ký quỹ. Không trộn quỹ giữa order.

**6. Rủi ro và bảo mật (0,2đ):** Chứng từ giả/oracle sai, tranh chấp, admin lạm quyền, reentrancy, double release. Dùng xác nhận chữ ký/bằng chứng, role/multisig cho trọng tài, CEI, SafeERC20, nonReentrant, kiểm tra trạng thái và timeout; không lưu PII thô trên chain.

### CÂU 52: Thiết kế Smart Contract quản lý công nợ và thanh toán hóa đơn

Doanh nghiệp A mua nguyên vật liệu từ doanh nghiệp B với thời hạn thanh toán 30 ngày. Hãy thiết kế hệ thống Smart Contract ghi nhận hóa đơn, xác nhận nghĩa vụ thanh toán, theo dõi hạn thanh toán và thực hiện thanh toán khi đủ điều kiện.

(Yêu cầu: Mô tả quy trình xác nhận hóa đơn, quản lý công nợ, xử lý thanh toán trễ hạn và tránh thanh toán trùng lặp)

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** A là bên mua/con nợ, B là nhà cung cấp/chủ nợ; kế toán hoặc người xác minh được cấp quyền. Ghi nhận công nợ 30 ngày và thanh toán đúng hóa đơn, tránh trùng.

**2. Quy trình nghiệp vụ (0,4đ):** B tạo invoice có invoiceId/hash duy nhất, amount, currency, thông tin giao hàng và ngày đến hạn (30 ngày từ mốc thỏa thuận). A kiểm tra, xác nhận hóa đơn; contract ghi nghĩa vụ còn lại. A nạp quỹ hoặc approve và pay trước/đúng hạn; hỗ trợ trả một phần nếu thỏa thuận, cập nhật outstanding. Quá dueDate và còn nợ → Overdue; ghi nhận lãi/phạt theo điều khoản nếu có. Tranh chấp hóa đơn đưa vào Disputed, chỉ sửa/hủy theo phê duyệt hai bên hoặc trọng tài.

**3. Trạng thái (0,2đ):** Issued → Accepted → PartiallyPaid → Paid; Accepted/PartiallyPaid → Overdue nếu quá hạn; Disputed/Cancelled theo quy tắc. Overdue có thể chuyển Paid khi trả đủ. Trạng thái trễ có thể suy ra theo timestamp.

**4. Hàm và điều kiện (0,3đ):** issueInvoice(id,amount,dueDate,hash) chỉ B, ID mới; acceptInvoice(id) chỉ A; payInvoice(id,amount) chỉ hóa đơn đã chấp nhận/còn nợ, amount≤outstanding, chưa Cancelled/Disputed; markOverdue(id) sau hạn; dispute/resolve/cancel theo quyền. Ghi paidAmount trước chuyển token; nếu chuyển lỗi, revert. Contract không tự lấy tiền từ A nếu không có số dư/allowance hoặc khoản nạp trước.

**5. Dòng tiền (0,2đ):** A → B bằng stablecoin, trực tiếp qua transferFrom hoặc từ quỹ A đã nạp; outstanding=invoiceAmount+penalty hợp lệ−paidAmount. Khi bằng 0, Paid. Không thu hai lần cùng invoice.

**6. Rủi ro và bảo mật (0,2đ):** ID trùng, thanh toán lặp, thiếu quỹ, sai chứng từ, lạm quyền thay số tiền. Hash duy nhất, trạng thái và số dư còn lại, CEI/SafeERC20, kiểm tra quyền, event audit; phạt chậm trả và xử lý pháp lý theo hợp đồng thực tế. Keeper chỉ kích hoạt hàm, không tự tạo tiền.

### CÂU 53: Thiết kế Smart Contract cho vay có tài sản thế chấp

Một nền tảng cho vay DeFi cho phép khách hàng thế chấp ETH để vay stablecoin. Hãy thiết kế quy trình gửi tài sản thế chấp, xác định hạn mức vay, giải ngân, tính lãi, hoàn trả khoản vay và thanh lý khi giá trị tài sản thế chấp giảm dưới ngưỡng an toàn.

(Yêu cầu: Xác định các hàm nghiệp vụ, tỷ lệ thế chấp, nguồn dữ liệu giá Oracle và điều kiện thanh lý)

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Borrower, lender/liquidity pool, oracle, liquidator, admin quản trị tham số. Cho vay stablecoin có ETH thế chấp vượt mức, bảo vệ khả năng thanh toán.

**2. Quy trình nghiệp vụ (0,4đ):** Người vay deposit ETH, oracle báo giá đã kiểm tra. CollateralValue=ETH×price; hạn mức tối đa=CollateralValue×LTVmax−nợ hiện có. Vay stablecoin nếu HF sau vay an toàn và pool đủ tiền. Tích lũy lãi theo thời gian/rate index, repay gốc+lãi. Chỉ rút collateral nếu HF sau rút vẫn an toàn hoặc nợ bằng 0. Khi HF<1, liquidator trả một phần/toàn bộ nợ, nhận collateral kèm bonus theo quy định; theo dõi bad debt nếu giá giảm quá nhanh.

**3. Trạng thái (0,2đ):** NoPosition → Collateralized → ActiveDebt → Repaid/Closed; ActiveDebt → Liquidatable (HF<1) → PartiallyLiquidated/Closed; HF được tính động, không cần một trạng thái lưu cố định.

**4. Hàm và điều kiện (0,3đ):** depositCollateral() payable; borrow(amount) kiểm tra oracle, liquidity, LTV và HF; accrueInterest(); repay(amount); withdrawCollateral(amount) kiểm tra sức khỏe vị thế; liquidate(user,repayAmount) chỉ HF<1, giới hạn close factor/bonus và collateral còn lại. Admin thay tham số qua quyền/timelock. Ví dụ 2.000 USD thế chấp, LTVmax=60% → vay tối đa 1.200; LT=80%, HF=1,33. Nếu thế chấp giảm còn 1.400, HF=0,933 → liquidatable.

**5. Dòng tiền (0,2đ):** Borrower → vault ETH; pool → borrower stablecoin; repay → pool (gốc+lãi, phân bổ theo cơ chế). Liquidator → pool stablecoin trả nợ, vault → liquidator ETH tương ứng; phần dư thuộc borrower.

**6. Rủi ro và bảo mật (0,2đ):** Oracle manipulation, liquidation sai, thanh khoản cạn, rounding/decimals, reentrancy. Dùng oracle đa nguồn/TWAP, kiểm tra freshness/deviation, circuit breaker, LTV/LT hợp lý, borrow cap, SafeERC20/CEI/nonReentrant, fuzz và invariant về nợ/thế chấp.

### CÂU 54: Thiết kế Smart Contract bảo hiểm chuyến bay

Một công ty bảo hiểm muốn tự động bồi thường nếu chuyến bay bị trễ quá 3 giờ. Khách hàng mua bảo hiểm bằng stablecoin trước giờ khởi hành. Hãy thiết kế quy trình mua bảo hiểm, ghi nhận hợp đồng, nhận dữ liệu chuyến bay, xác minh điều kiện và tự động chi trả bồi thường.

(Yêu cầu: Giải thích vai trò của Oracle, cách xác thực dữ liệu ngoài Blockchain, quản lý quỹ bồi thường và ngăn yêu cầu chi trả nhiều lần).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Công ty bảo hiểm, khách mua, oracle dữ liệu bay, keeper tùy chọn. Bồi thường bằng stablecoin nếu chuyến bay trễ hơn 3 giờ theo điều khoản xác định.

**2. Quy trình nghiệp vụ (0,4đ):** Công ty nạp quỹ dự phòng và công bố premium/payout; khách mua trước scheduledDeparture, ghi policyId, flightId, thời gian chuẩn, số tiền và địa chỉ. Reserve đủ payout cho policy. Sau chuyến bay, oracle cung cấp actualDeparture (hoặc mốc đến, phải thống nhất trước) và chứng thực flightId. Tính delay=actual−scheduled; nếu >10.800 giây thì eligible, nếu không thì hết hiệu lực. Keeper hoặc khách gọi claim; dữ liệu thiếu/mâu thuẫn chuyển kiểm tra/dispute theo hạn và điều khoản hủy chuyến.

**3. Trạng thái (0,2đ):** Active → AwaitingOracle → Eligible → Paid hoặc NotEligible/Expired; nhánh Disputed/Cancelled theo điều khoản. Paid là trạng thái cuối.

**4. Hàm và điều kiện (0,3đ):** fundReserve(amount) insurer; buyPolicy(flightId,...) trước giờ khởi hành, đủ premium và reserve; submitFlightData(id,...) chỉ oracle được cấp quyền, kiểm tra chữ ký/timestamp/chống replay; evaluate(id) sau dữ liệu final; claim(id) chỉ beneficiary hoặc keeper trả đúng beneficiary, Eligible và chưa paid; resolveDispute theo quyền. update paid trước chuyển tiền; mỗi policy chỉ chi một lần.

**5. Dòng tiền (0,2đ):** Người mua → quỹ premium; insurer → quỹ dự phòng; đủ điều kiện thì quỹ → beneficiary payout đã cam kết, giải phóng reserve sau khi kết thúc. Không giải ngân vượt reserve.

**6. Rủi ro và bảo mật (0,2đ):** Oracle sai/giả, lịch bay thay đổi, dữ liệu lặp, thiếu dự phòng, double claim. Dùng nhiều nguồn/attestation, chuẩn UTC và flight/date ID, deadline, nonce, quỹ dự phòng, CEI/SafeERC20, role; cần quy tắc rõ cho chuyến hủy và ràng buộc pháp lý. Smart contract cần transaction gọi mới tự thực thi được.

### CÂU 55: Thiết kế Smart Contract thanh toán theo tiến độ giao hàng

Một doanh nghiệp nhập khẩu ký hợp đồng mua 1.000 sản phẩm, thanh toán 30% khi ký hợp đồng, 40% khi hàng đến kho và 30% sau khi kiểm định chất lượng. Hãy thiết kế quy trình Smart Contract tự động giải ngân theo từng mốc.

(Yêu cầu: Xác định trạng thái hợp đồng, điều kiện xác nhận từng mốc, quyền của các bên và xử lý trường hợp hàng không đạt chất lượng).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Importer/buyer, supplier/seller, kho/đơn vị logistics, đơn vị kiểm định và trọng tài. Thanh toán hợp đồng 1.000 sản phẩm theo ba milestone 30%–40%–30%.

**2. Quy trình nghiệp vụ (0,4đ):** Hai bên xác nhận hợp đồng tổng giá V, tiêu chí số lượng/chất lượng và deadline; buyer nạp V vào escrow (giả định tài trợ đầy đủ). Khi ký hợp đồng hợp lệ, release 0,3V; sau hàng đến kho đủ 1.000 hoặc theo điều khoản chấp nhận, kho ký chứng từ và buyer xác nhận → release 0,4V; kiểm định đạt → release 0,3V cuối. Nếu thiếu hàng/không đạt, khóa phần chưa trả, mở dispute, sửa chữa/thay thế, giảm giá hoặc hoàn tiền theo quyết định; khoản đã trả không tự đảo ngược, cần điều khoản bảo đảm/thu hồi ngoài chuỗi.

**3. Trạng thái (0,2đ):** Created → Funded → ContractSigned/FirstPaid → WarehouseConfirmed/SecondPaid → QualityApproved → Completed; nhánh FailedInspection/Disputed → Settled/Refunded. Lưu paid[3] hoặc bitmap để mỗi milestone chỉ trả một lần.

**4. Hàm và điều kiện (0,3đ):** createContract(V,qty,deadlines); fund(); confirmSigning() hai bên; confirmArrival(proofHash,qty) chỉ logistics/buyer theo quyền; confirmQuality(proofHash,result) chỉ inspector được chỉ định; releaseMilestone(i) chỉ khi bằng chứng hợp lệ, milestone trước đã hoàn tất và chưa paid[i]; dispute/resolve/refundRemaining theo quyền và thời hạn. CEI trước transfer.

**5. Dòng tiền (0,2đ):** Buyer → escrow V; escrow → seller 0,3V + 0,4V + 0,3V theo mốc; phần chưa giải ngân hoàn buyer hoặc chia khi dispute. Tổng chi không vượt V; xử lý phần dư do làm tròn ở mốc cuối.

**6. Rủi ro và bảo mật (0,2đ):** Chứng từ giả, inspector thông đồng, double payment, sai deadline/chất lượng, khóa quỹ. Xác thực signer/chữ ký, hash chứng từ, phân quyền, multisig/trọng tài, timeout, SafeERC20/nonReentrant, event và quy trình pháp lý.

### CÂU 56: Thiết kế Smart Contract quỹ đầu tư sử dụng ERC-4626 Vault

Một quỹ đầu tư cho phép nhà đầu tư gửi USDC và nhận Share Token đại diện cho tỷ lệ sở hữu trong quỹ. Giá trị tài sản quỹ thay đổi theo kết quả đầu tư. Hãy thiết kế quy trình gửi vốn, phát hành share, cập nhật giá trị tài sản, rút vốn và phân bổ lợi nhuận.

(Yêu cầu: Giải thích các hàm deposit(), mint(), withdraw(), redeem(), cơ chế định giá share và quản lý thanh khoản).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Nhà đầu tư, vault quản lý USDC, strategy manager, custodian/oracle nếu có, admin. Share ERC-20 đại diện tỷ lệ tài sản ròng, phân bổ lợi nhuận theo sở hữu.

**2. Quy trình nghiệp vụ (0,4đ):** Investor approve USDC, deposit assets hoặc mint số shares yêu cầu. Vault đầu tư theo chiến lược đã phê duyệt; totalAssets tính tiền nhàn rỗi + tài sản chiến lược có thể quy đổi theo chính sách định giá, trừ nghĩa vụ thích hợp. Lợi nhuận làm tăng assets/share, lỗ làm giảm. Khi rút, investor dùng withdraw hoặc redeem, vault thu hồi thanh khoản nếu có thể; nếu hạn chế thanh khoản, giới hạn maxWithdraw/maxRedeem hoặc quy trình rút theo kỳ được công bố. Ví dụ 1.000 USDC/1.000 shares tăng lên 1.200 → 100 shares trị giá 120 USDC.

**3. Trạng thái (0,2đ):** Active (deposit/redeem), Paused (dừng chức năng nhạy cảm), WithdrawalLimited nếu thanh khoản không đủ, Closed/Liquidating khi kết thúc quỹ. Không dùng pause để tùy tiện chiếm quyền rút.

**4. Hàm và điều kiện (0,3đ):** deposit(assets,receiver) mint shares tương ứng; mint(shares,receiver) nhận assets cần thiết; withdraw(assets,receiver,owner) burn shares cần thiết; redeem(shares,receiver,owner) trả assets theo shares. totalAssets(), convertToShares(), convertToAssets(), preview*, max*; manager allocate/rebalance chỉ trong giới hạn và quyền, update NAV qua dữ liệu xác minh. Với A=totalAssets,S=totalSupply, shares≈assets×S/A, assets≈shares×A/S khi A,S>0; xử lý rounding, initial deposit, fee và slippage theo chuẩn.

**5. Dòng tiền (0,2đ):** Investor → vault USDC → strategy theo giới hạn; strategy → vault gốc/lãi; vault → investor khi burn shares. Lợi nhuận phản ánh trong NAV/share, không cần loop phân phát cho tất cả. Không trả vượt tài sản/thanh khoản khả dụng.

**6. Rủi ro và bảo mật (0,2đ):** Donation/inflation attack, định giá sai, strategy lỗ, thiếu thanh khoản, admin lạm quyền. Virtual shares/assets, minSharesOut, oracle độc lập, cap/whitelist strategy, multisig/timelock, SafeERC20/CEI, invariant totalAssets và share accounting; ERC-4626 không đảm bảo lợi nhuận.

### CÂU 57: Thiết kế Smart Contract huy động vốn cộng đồng (Crowdfunding)

Một startup muốn huy động 500.000 USDC trong vòng 60 ngày. Nếu đạt mục tiêu, startup được nhận vốn; nếu không đạt, nhà đầu tư được hoàn tiền. Hãy thiết kế quy trình góp vốn, kiểm tra mục tiêu, kết thúc chiến dịch, giải ngân và hoàn tiền.

(Yêu cầu: Xác định trạng thái chiến dịch, hàm contribute(), finalize(), claimRefund(), withdrawFunds() và cách ngăn rút tiền trái phép).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Startup/beneficiary, contributors, crowdfunding contract; huy động 500.000 USDC trong 60 ngày, đạt mục tiêu mới giải ngân.

**2. Quy trình nghiệp vụ (0,4đ):** Khởi tạo goal=500.000×10^6 (USDC 6 decimals giả định), deadline=start+60 days, beneficiary cố định. Người góp approve và contribute trước deadline, ghi contribution[user], totalRaised. Sau deadline, bất kỳ ai gọi finalize: totalRaised≥goal → Successful; ngược lại Failed. Successful: beneficiary gọi withdrawFunds một lần; Failed: từng contributor gọi claimRefund để nhận toàn bộ phần đã góp. Giả định không kết thúc sớm; nếu muốn giới hạn vượt goal cần quy định ngay khi tạo.

**3. Trạng thái (0,2đ):** Funding → Successful → Withdrawn hoặc Funding → Failed; từng contributor có refunded/claimed flag (hoặc contribution=0). Không cho contribute sau hạn hay finalize hai lần.

**4. Hàm và điều kiện (0,3đ):** contribute(amount) amount>0, Funding, block.timestamp<deadline, nhận USDC và cập nhật số thực nhận; finalize() chỉ Funding và timestamp≥deadline; claimRefund() chỉ Failed, contribution[msg.sender]>0, đặt 0 trước transfer; withdrawFunds() chỉ beneficiary, Successful, chưa rút, đặt Withdrawn trước chuyển. Không cho admin rút quỹ campaign khi chưa thành công.

**5. Dòng tiền (0,2đ):** Contributors → contract; nếu đạt 500.000 trở lên → startup; nếu không → từng contributor. Tổng refund≤totalRaised và không dùng vòng lặp không giới hạn. Dùng số dư theo sổ cái chiến dịch, không coi donation ngoài luồng là contribution.

**6. Rủi ro và bảo mật (0,2đ):** Rút trái phép, refund lặp, reentrancy, DoS vòng lặp, sai decimals, startup không thực hiện cam kết ngoài chuỗi. Role/beneficiary cố định, CEI/SafeERC20/nonReentrant, pull refund, event, kiểm thử biên goal/deadline; có điều khoản pháp lý cho nghĩa vụ ngoài chuỗi.

### CÂU 58: Thiết kế Smart Contract chia nhỏ quyền lợi đầu tư bất động sản

Một công ty muốn huy động vốn cho bất động sản trị giá 20 tỷ đồng thông qua token đại diện cho quyền lợi kinh tế của nhà đầu tư. Hãy thiết kế quy trình phát hành token, xác minh nhà đầu tư, phân phối token, nhận doanh thu cho thuê và phân chia lợi nhuận theo tỷ lệ nắm giữ.

(Yêu cầu: Lựa chọn chuẩn token, thiết kế phân quyền, cơ chế phân phối lợi nhuận và kiểm soát chuyển nhượng theo quy định pháp lý).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Công ty/SPV nắm tài sản, custodian, investor đã KYC, đơn vị quản lý cho thuê/kiểm toán, contract và cơ quan pháp lý. Token đại diện quyền lợi kinh tế của bất động sản 20 tỷ VND, không mặc định là giấy chứng nhận sở hữu.

**2. Quy trình nghiệp vụ (0,4đ):** SPV xác lập quyền pháp lý và điều khoản phân chia; thiết kế ERC-20 permissioned, ví dụ 2 triệu token × 10.000 VND giá danh nghĩa (giả định toàn bộ 20 tỷ được token hóa). Investor KYC/AML, whitelist địa chỉ, nạp phương tiện thanh toán hợp lệ → mint/phân phối theo số đăng ký; hạn chế chuyển chỉ giữa ví đủ điều kiện. Công ty thu tiền thuê off-chain, xác minh doanh thu ròng sau chi phí, nạp quỹ phân phối stablecoin. Chốt quyền theo snapshot/checkpoint tại kỳ, investor claim theo tỷ lệ nắm giữ tại thời điểm chốt. Nếu bán tài sản/kết thúc dự án, phân bổ theo hợp đồng pháp lý.

**3. Trạng thái (0,2đ):** Offering → Active → Closed/Liquidating; investor PendingKYC/Whitelisted/Revoked; kỳ phân phối Pending → Funded → Claimable/Closed. Revoked xử lý theo quy định, không tước tài sản tùy ý.

**4. Hàm và điều kiện (0,3đ):** approveInvestor/revokeInvestor chỉ compliance; subscribe(amount) đúng whitelist/cap; mint chỉ issuer; transfer kiểm tra cả from/to được phép (ngoại lệ mint/burn được kiểm soát); fundDistribution(period,amount) chỉ quỹ; setRecordDate/snapshot; claimDividend(period) kiểm tra quyền snapshot, chưa claim và kỳ đã fund; redeem/liquidate theo pháp lý. D_i=netDistribution×balance_i(snapshot)/eligibleSupply(snapshot), xử lý rounding và phần dư.

**5. Dòng tiền (0,2đ):** Investor → SPV/escrow theo quy định → tài sản thật; SPV → investor token. Người thuê → SPV (off-chain) → quỹ lợi nhuận đã xác minh → investor qua claim. Chuyển đổi VND/stablecoin cần tỷ giá và quy trình được phép.

**6. Rủi ro và bảo mật (0,2đ):** RWA không có bảo chứng, pháp lý/lưu ký, oracle/tỷ giá, KYC, phân phối trùng, quản trị. Audit tài sản, hợp đồng pháp lý, xác thực báo cáo, snapshot chống chuyển token nhận hai lần, multisig, SafeERC20/CEI; bảo mật PII ngoài chain.

### CÂU 59: Thiết kế Smart Contract trả lương tự động

Một doanh nghiệp trả lương hàng tháng cho 100 nhân viên bằng stablecoin. Hãy thiết kế hệ thống Smart Contract quản lý danh sách nhân viên, mức lương, kỳ trả lương, quỹ tiền lương và việc rút lương của từng nhân viên.

(Yêu cầu: Đề xuất các hàm đăng ký nhân viên, nạp quỹ, xác nhận kỳ lương, claimSalary() và xử lý nghỉ việc, thay đổi lương hoặc thiếu ngân sách).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Employer/HR, finance/payroll admin, 100 nhân viên và contract. Trả lương stablecoin hàng tháng chính xác, từng người tự claim, không rút trùng.

**2. Quy trình nghiệp vụ (0,4đ):** HR đăng ký wallet, mức lương, ngày hiệu lực. Finance xác nhận kỳ lương và tạo entitlement riêng cho mỗi nhân viên theo mức lương/điều chỉnh đã duyệt tại kỳ; nạp đủ tổng payroll. Sau khi khóa bảng lương và tới ngày trả, mỗi nhân viên gọi claimSalary(period). Thay đổi lương chỉ có hiệu lực kỳ tương lai hoặc theo quyết toán rõ ràng; nghỉ việc chốt lương đến ngày nghỉ và giữ quyền claim đã phát sinh. Thiếu quỹ: không mở kỳ claim cho đến khi đủ tiền (giả định không trả một phần), báo finance bổ sung.

**3. Trạng thái (0,2đ):** Employee Active/Inactive; kỳ Draft → Confirmed → Funded → Claimable → Closed; nếu thiếu quỹ FundingPending. Claim individual Unclaimed/Claimed; có thể đóng khi tất cả entitlement đã thanh toán hoặc theo quy định công bố.

**4. Hàm và điều kiện (0,3đ):** addEmployee(addr,salary) onlyHR; updateSalary(addr,new,fromPeriod); deactivateEmployee(addr); fundPayroll(amount) finance; confirmPeriod(period,entitlements) kiểm tra chưa khóa, lưu snapshot/mapping hoặc Merkle root; openClaims(period) đến hạn và reserve đủ; claimSalary(period[,proof]) chỉ người có quyền, chưa claim, cập nhật claimed trước transfer. Hàm rescue chỉ tiền dư ngoài nghĩa vụ, không rút reserve. Không loop thanh toán tất cả trong một transaction.

**5. Dòng tiền (0,2đ):** Employer → payroll contract quỹ stablecoin; khi claim, contract → từng nhân viên đúng số entitlement. Reserve theo kỳ; tổng chi≤quỹ kỳ, tránh dùng quỹ kỳ khác.

**6. Rủi ro và bảo mật (0,2đ):** Lộ lương, HR thay dữ liệu, thiếu quỹ, địa chỉ sai, double claim, DoS. Role tách HR/finance, duyệt multisig, snapshot bất biến sau xác nhận, pull claim, CEI/SafeERC20, kiểm thử tổng nghĩa vụ. Blockchain công khai: hạn chế dữ liệu cá nhân, dùng commitment/giải pháp quyền riêng tư phù hợp; Merkle proof không tự làm số tiền bí mật.

### CÂU 60: Thiết kế Smart Contract DAO quản lý ngân sách

Một tổ chức DAO có ngân sách 1 triệu USDC. Các thành viên được quyền đề xuất khoản chi và biểu quyết trước khi giải ngân. Hãy thiết kế quy trình tạo đề xuất, kiểm tra quyền biểu quyết, bỏ phiếu, xác định kết quả và thực hiện thanh toán.

( Yêu cầu: Xác định cơ chế voting power, quorum, thời gian biểu quyết, timelock, chống thực thi trùng lặp và quyền dừng khẩn cấp).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** DAO members/delegates, Governor, Timelock, Treasury chứa 1 triệu USDC, guardian có quyền dừng giới hạn. Khoản chi chỉ giải ngân sau đề xuất hợp lệ và biểu quyết.

**2. Quy trình nghiệp vụ (0,4đ):** Thành viên đạt proposalThreshold tạo đề xuất recipient, amount, mục đích và calldata/hash. Sau votingDelay, chốt voting power tại snapshot/checkpoint và mở votingPeriod; mỗi địa chỉ bỏ phiếu theo quyền đã chốt. Hết hạn, kiểm tra quorum và tỷ lệ ủng hộ theo quy tắc, nếu đạt thì queue Timelock, hết delay thì execute chi tiền đúng proposal; nếu không đạt Defeated. Guardian chỉ pause/cancel theo điều kiện khẩn cấp, không tự duyệt chi.

**3. Trạng thái (0,2đ):** Pending → Active → Succeeded → Queued → Executed; nhánh Defeated/Cancelled/Expired. Treasury Active/Paused. Mỗi proposalId duy nhất và thực thi một lần.

**4. Hàm và điều kiện (0,3đ):** propose(to,amount,descriptionHash) votingPower≥threshold; castVote(id,support) trong thời gian, chưa vote hoặc quy tắc đổi phiếu được kiểm soát, dùng getPastVotes; finalize/state(id) sau kỳ; queue(id) chỉ Succeeded; execute(id) chỉ Timelock đủ delay, chưa executed, amount≤availableBudget, đúng calldata; emergencyPause chỉ guardian/multisig, có giới hạn và quy trình unpause. Ví dụ quorum 20% tổng voting power, pass khi for>against, timelock 48h (tham số minh họa, đề không ấn định).

**5. Dòng tiền (0,2đ):** Treasury giữ 1 triệu USDC → người nhận chỉ theo proposal đã thông qua; ghi chi đã thực thi và ngân sách còn lại. Nếu nhiều proposal được duyệt, reserve/kiểm tra ngân sách lúc execute để không chi vượt quỹ.

**6. Rủi ro và bảo mật (0,2đ):** Flash-loan governance, vote buying, low-turnout capture, thao túng admin, replay execution. ERC20Votes checkpoint, delay/quorum/timelock, multisig, proposal hash, CEI/SafeERC20 và invariant không giải ngân ngoài proposal. Guardian không được có quyền rút tiền tùy ý.

### CÂU 61: Thiết kế Smart Contract thanh toán thương mại xuyên biên giới

Doanh nghiệp Việt Nam nhập hàng từ nhà cung cấp nước ngoài và muốn thanh toán bằng stablecoin sau khi chứng từ giao hàng được xác minh. Hãy thiết kế quy trình khóa tiền, kiểm tra chứng từ, xác nhận giao hàng và giải ngân cho nhà xuất khẩu.

(Yêu cầu: Phân tích vai trò của các bên, Oracle hoặc tổ chức xác minh, rủi ro tỷ giá, tuân thủ pháp lý và cơ chế giải quyết tranh chấp).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Importer Việt Nam, exporter nước ngoài, ngân hàng/PSP hoặc đơn vị chuyển đổi được phép, logistics, oracle/đơn vị xác minh chứng từ, trọng tài. Thanh toán stablecoin sau khi bộ chứng từ hợp lệ và điều kiện giao hàng được xác nhận.

**2. Quy trình nghiệp vụ (0,4đ):** Hai bên thống nhất hợp đồng, giá/currency, stablecoin/chain, điều kiện Incoterms, chứng từ (invoice, bill of lading, chứng nhận giao hàng) và deadline. Hoàn thành KYC/AML và kiểm tra tuân thủ. Importer nạp stablecoin hợp lệ vào escrow; exporter giao hàng, nộp hash chứng từ; đơn vị xác minh kiểm tra bản thật và ký attestation gắn orderId, hash, thời gian. Khi đủ điều kiện, buyer xác nhận hoặc keeper kích hoạt release theo quy tắc; thiếu/sai chứng từ mở dispute, trọng tài giải quyết, hoàn tiền hoặc chia quỹ. Nếu quá hạn, áp dụng timeout đã thỏa thuận.

**3. Trạng thái (0,2đ):** Created → Compliant/Funded → Shipped → DocumentsSubmitted → Verified → Released; nhánh Disputed → Settled/Refunded; Expired theo điều kiện.

**4. Hàm và điều kiện (0,3đ):** createTrade(...); fund(id) chỉ importer và đủ KYC/amount; submitDocuments(id,hash) chỉ exporter; verifyDocuments(id,attestation) chỉ verifier, đúng chữ ký/nonce/deadline; confirmDelivery(id) theo quyền đã quy định; release(id) chỉ Verified và đủ điều kiện, chưa paid; dispute/resolve/refundExpired theo quyền. Nếu định giá bằng VND/USD, quy định oracle tỷ giá, thời điểm khóa giá, giới hạn depeg và cách xử lý chênh lệch trước khi fund.

**5. Dòng tiền (0,2đ):** Importer đổi/nạp stablecoin qua kênh hợp pháp → escrow → exporter khi release; exporter có thể đổi sang tiền pháp định qua kênh được phép. Phí network/chuyển đổi phân bổ theo hợp đồng; refund quay về importer. Không coi stablecoin luôn bằng 1 USD.

**6. Rủi ro và bảo mật (0,2đ):** Rủi ro tỷ giá/depeg, issuer đóng băng, oracle/chứng từ giả, sai chain, sanctions/KYC/AML và quy định thanh toán xuyên biên giới. Định giá và điều kiện rõ, verifier độc lập, role/multisig, chống replay, CEI/SafeERC20, dữ liệu nhạy cảm off-chain, cơ chế pháp lý/trọng tài. Mô hình là thiết kế học thuật, không khẳng định stablecoin được phép dùng thanh toán tại Việt Nam.

### CÂU 62: Thiết kế Smart Contract phát hành và thanh toán trái phiếu số

Một doanh nghiệp phát hành trái phiếu số kỳ hạn 12 tháng, trả lãi mỗi 3 tháng và hoàn trả gốc khi đáo hạn. Hãy thiết kế quy trình phát hành, phân phối, quản lý người sở hữu, trả lãi định kỳ và thanh toán gốc.

(Yêu cầu: Xác định cấu trúc dữ liệu trái phiếu, cơ chế tính lãi, ngày chốt quyền, nguồn tiền thanh toán, kiểm soát chuyển nhượng và xử lý khi tổ chức phát hành mất khả năng thanh toán).

**Lời giải:**

**1. Các bên và mục tiêu (0,2đ):** Issuer, investor đủ điều kiện, registrar/custodian, paying agent, verifier/đại diện trái chủ. Phát hành trái phiếu số kỳ hạn 12 tháng, trả coupon mỗi 3 tháng, hoàn principal khi đáo hạn.

**2. Quy trình nghiệp vụ (0,4đ):** Khởi tạo series gồm faceValue F, issueDate, maturity=12 tháng, annualCouponRate r, bốn record/payment dates, cap, currency và điều kiện chuyển nhượng. Investor KYC, subscribe/mua, nhận token đại diện mệnh giá. Tại từng record date chốt số token n_i bằng snapshot/checkpoint; issuer nạp đủ quỹ coupon trước payment date. Nếu coupon cố định trả quý, C_i=n_i×F×r/4 (giả định các kỳ bằng nhau, nếu day count khác dùng hợp đồng). Investor claim coupon từng kỳ. Đáo hạn issuer nạp principal, chốt quyền, holder redeem principal và burn/đánh dấu token đã tất toán; coupon cuối trả riêng, không lặp. Thiếu quỹ quá hạn → Default, ghi nghĩa vụ chưa trả, tạm dừng redemption nếu cần, xử lý theo điều khoản và đại diện trái chủ.

**3. Trạng thái (0,2đ):** Offering → Active → Matured → Redeemed/Closed; nhánh Default/Restructuring. Mỗi kỳ coupon Unfunded → Funded → Claimable → Paid/Closed theo từng holder; principal Unclaimed/Claimed.

**4. Hàm và điều kiện (0,3đ):** createSeries(params) issuer; whitelistInvestor(); subscribe(qty) trong offering, cap và KYC; transfer chỉ giữa investor hợp lệ; snapshotCoupon(period) theo mốc đã cố định; fundCoupon(period,amount) issuer; claimCoupon(period) holder tại record date, đến hạn, chưa claim, đủ reserve; fundPrincipal(); redeem(qty) sau maturity, đúng quyền chốt, chưa trả và đủ quỹ, burn trước chuyển. markDefault() sau hạn thiếu quỹ; không cho issuer sửa tùy ý coupon/rate/maturity. Có thể dùng ERC-20 hạn chế chuyển nhượng cho một series, ERC-1155 nếu nhiều series.

**5. Dòng tiền (0,2đ):** Investor → issuer/escrow khi mua; issuer → quỹ coupon mỗi quý → holder theo snapshot; issuer → quỹ principal → holder khi redemption. Ví dụ F=1.000 USDC, r=8%/năm, 1 token: coupon quý=20 USDC, cả năm=80, gốc=1.000 (minh họa). Tổng nghĩa vụ coupon và principal quản lý riêng, không trả vượt reserve.

**6. Rủi ro và bảo mật (0,2đ):** Issuer mất khả năng trả nợ (smart contract không tự tạo tiền), transfer quanh record date, double claim/redeem, sai rounding, KYC/luật chứng khoán và lưu ký. Snapshot, trạng thái đã trả, burn/lock khi tất toán, CEI/SafeERC20, multisig, lịch bất biến, kiểm toán và cơ chế default/restructuring thực thi ngoài chain theo hợp đồng pháp lý.
