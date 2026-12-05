# Part II — Written questions and model answers (62)

The 62 written questions are divided into three groups: Q1–25 (theory), Q26–50 (analysis and application), and Q51–62 (smart-contract design). The model designs, illustrative parameters and additional calculation examples are proposed solutions, not facts prescribed by the instructor. Where the slides were incomplete or unavailable, technical explanations were inferred within the scope of the syllabus. These are not official instructor answers. The code in Q42 is illustrative and has not been compiled or tested.

## Marking rubric for Q51–Q62 (1.5 points per question)

| Assessment criterion | Points |
|---|---:|
| Identify the parties and business objective | 0.2 |
| Describe the business process | 0.4 |
| Define smart-contract states | 0.2 |
| Propose functions and execution conditions | 0.3 |
| Describe the flow of funds/assets | 0.2 |
| Analyze risks and security measures | 0.2 |
| **Total** | **1.5** |

## Part 1. Theory (Q1–Q25)

### Q1. Define blockchain and explain the roles of blocks, hashes and consensus in protecting data integrity.

**Model answer:**

A blockchain is a peer-to-peer distributed ledger protected by cryptography. It is append-only and updated through consensus. A block contains transactions and a header; the header usually contains the hash of the previous block. A hash acts as a data fingerprint: modifying a transaction changes the hash and breaks the link to the next block. A consensus mechanism (such as PoW or PoS) helps nodes agree on the valid history and makes rewriting that history difficult. Hashing detects modifications; consensus determines which history is accepted. Immutability means that changes are difficult under stated security assumptions, not that changes are absolutely impossible.

### Q2. Distinguish a blockchain wallet's public key, private key and address. Explain the role of a digital signature when sending a transaction.

**Model answer:**

A private key is a secret number used to sign transactions and must be kept confidential. A public key is derived from the private key (`ECC: Q = d·G`) and is used to verify signatures. A wallet address is an identifier for receiving assets, generated according to network rules and often derived from the public key. When sending a transaction, the wallet signs the data with the private key. A node verifies the signature and spending authority using the public key or by recovering the signer. The signature proves control of the key and integrity of the signed data without revealing the private key. Share the address, never the private key or seed phrase.

### Q3. Explain the important properties of cryptographic hash functions and their applications in blockchain.

**Model answer:**

A cryptographic hash function maps data of arbitrary length to a fixed-length digest. Determinism: the same input produces the same hash. Preimage resistance: given a hash, it is difficult to find an input that produces it. Second-preimage resistance: given an input, it is difficult to find a different input with the same hash. Collision resistance: it is difficult to find any two different inputs with the same hash; for a 256-bit hash, the birthday bound is approximately `2^128`. Avalanche effect: changing one input bit changes many output bits. Applications include transaction IDs, previous-hash links between blocks, Merkle roots, PoW and data commitments. Hashing is not encryption that can be reversed by decryption.

### Q4. What is a Merkle Tree? Explain the roles of the Merkle Root and Merkle Proof in transaction verification.

**Model answer:**

A Merkle Tree is a hash tree: leaves are transaction hashes, and a parent node is `H(left hash || right hash)`. Bitcoin duplicates the final node when a level has an odd number of nodes. The Merkle root is the hash at the top of the tree; it commits to the transaction set and its order. A Merkle proof contains sibling hashes and left/right position information along the path from a leaf to the root. The verifier recomputes the root and compares it with the root in a trusted block header. If they match, the proof shows that the transaction belongs to the block. A tree with 8 leaves requires only 3 sibling hashes; generally, the proof size is `O(log n)`. This supports SPV without downloading the whole block. A proof does not replace validation of the block header or chain.

### Q5. What is Bitcoin's UTXO model? Explain how a transaction spends UTXOs and creates new outputs.

**Model answer:**

A UTXO (Unspent Transaction Output) is an unspent transaction output with a value and a locking script. A transaction references a UTXO through an outpoint `(txid, vout)` and provides a witness/script to prove spending authority. Each input is spent in full, and new outputs are created for the recipient and for change. `Fee = total inputs − total outputs`. For example, with an input of 0.8 BTC, a payment of 0.5 BTC and a fee of 0.0001 BTC, the change output is 0.2999 BTC. Nodes verify signatures, ensure the UTXOs are unspent and check that total inputs are sufficient. After confirmation, the old inputs are removed from the UTXO set and the new outputs are added.

### Q6. Explain how Proof of Work operates and the roles of nonce, target and difficulty.

**Model answer:**

PoW requires a miner to find a block header whose double-SHA256 hash, interpreted as a number, is less than or equal to the target. The miner tries different nonce values and, when necessary, changes `extraNonce` or the timestamp to expand the search space. A smaller target makes it harder to find a valid hash; difficulty is inversely related to the target. Bitcoin adjusts difficulty every 2,016 blocks to maintain an average block time of about 10 minutes. Nodes can easily verify the hash and block rules. The valid chain with the greatest chainwork is selected, so rewriting history requires repeating and exceeding the accumulated work of the honest chain.

### Q7. Distinguish an Externally Owned Account (EOA) from a Smart Contract Account on Ethereum.

**Model answer:**

An EOA is controlled by a private key and has an address, balance and nonce. It sends signed transactions and ordinarily has no contract logic of its own. A contract account has an address, balance, code and storage; it executes logic when called and does not have its own private key for signing transactions like an EOA. An EOA calls a contract through a transaction, and a contract can call another contract. Both can hold ETH and tokens; state and nonce are chain-specific. Note that EIP-7702 allows an EOA to delegate code, so this is the traditional distinction taught in the lesson.

### Q8. Explain Gas, Gas Limit, Base Fee and Priority Fee in Ethereum.

**Model answer:**

Gas measures the EVM resources required for processing. A transaction's gas limit is the maximum gas the sender allows; execution fails if it runs out of gas. The base fee is the protocol-adjusted base charge based on block usage and is burned under EIP-1559. The priority fee is the tip paid to the proposer. A type-2 transaction specifies `maxFeePerGas` and `maxPriorityFeePerGas`; `effectiveGasPrice = min(maxFeePerGas, baseFee + maxPriorityFeePerGas)`. `Total fee = gasUsed × effectiveGasPrice`; `burned = gasUsed × baseFee`; `tip = total − burned`. Example: 21,000 gas, base fee 8 gwei and tip 2 gwei, with a sufficiently high cap, gives a fee of 0.00021 ETH. A reverted transaction still pays for gas used.

### Q9. Distinguish `storage`, `memory` and `calldata` in Solidity. Give usage examples.

**Model answer:**

`Storage` holds state data that persists between transactions. Reads and writes access on-chain state, and writes cost gas; for example, `mapping(address => uint256) balances`. `Memory` is temporary data for one call and can be modified; for example, `uint256[] memory tmp = new uint256[](n)`. `Calldata` is the read-only input area of a function call and is often cheaper than copying data into memory; for example, `function register(string calldata name) external`. Data locations are especially important for reference types. Modifying memory does not automatically update storage; a storage reference can modify the original data.

### Q10. Explain the functions of `require()`, `revert()` and `assert()` in Solidity. Give a use case for each.

**Model answer:**

`require(condition, "reason")` checks inputs or business conditions, for example `require(amount <= balances[msg.sender])`. `revert()` deliberately stops execution and rolls back state; it can use a custom error, such as `if (bytes(name).length == 0) revert EmptyName()`. `assert(condition)` checks an internal invariant whose failure indicates a bug, for example `assert(totalAfter == totalBefore)` when transferring tokens without minting or burning. Solidity 0.8 raises a Panic when an assertion fails. All three revert changes in the reverted call scope. Gas already used is charged; the remaining gas is not automatically all consumed.

### Q11. Distinguish `public`, `private`, `internal` and `external` in Solidity function declarations.

**Model answer:**

`public`: callable externally and internally, and accessible to derived contracts. `external`: part of the external interface; it cannot be called internally by its name directly (`this.f()` creates an external call). `internal`: callable by the current contract and derived contracts, but not directly from outside. `private`: accessible only within the declaring contract. Examples: `transfer` may be `external`/`public`, `_mint` may be `internal`, and `_helper` may be `private`. `private` does not make blockchain data secret; it restricts access at the language level.

### Q12. Explain the difference between `view`, `pure` and state-changing functions in Solidity.

**Model answer:**

A `view` function can read state but cannot modify it, for example `balanceOf(address)`. A `pure` function neither reads nor modifies state, for example `add(uint a,uint b) pure returns(uint)`. A nonpayable or payable function can modify storage or emit events; a payable function can also receive native coins. An off-chain read through `eth_call` does not require a signed transaction or real gas payment. However, calling a view/pure function within a transaction still consumes execution gas. A state change is recorded only when the transaction succeeds.

### Q13. Explain the roles of a constructor, modifier and event in a smart contract. Give examples.

**Model answer:**

A constructor runs when the contract is deployed and initializes state, for example `constructor(){ owner = msg.sender; }`. A modifier applies common conditions before/after a function body, for example `modifier onlyOwner(){ require(msg.sender == owner); _; }`. An event records logs in the receipt for frontends/indexers to monitor, for example `event Registered(address indexed who,string name); emit Registered(msg.sender,name);`. Logs should not replace storage for data that the contract itself must access. For a proxy, use an initializer instead of relying on the implementation constructor to initialize proxy state.

### Q14. Explain the functions of `totalSupply()`, `balanceOf()` and `transfer()` in ERC-20.

**Model answer:**

`totalSupply()` returns the total amount of existing tokens in base units. `balanceOf(account)` returns the balance of an address. `transfer(to,amount)` transfers tokens from `msg.sender` to `to` if the sender has enough balance and all conditions are met, and emits `Transfer`. For example, if A has 100 tokens and calls `transfer(B,30)`, A has 70 and B gains 30; total supply remains unchanged. With 18 decimals, one token equals `10^18` base units. ERC-20 `totalSupply` is not the same as market circulating supply.

### Q15. Explain how `approve()`, `allowance()` and `transferFrom()` work in ERC-20. Give an example.

**Model answer:**

`approve(spender,amount)` sets the allowance that a spender may use on behalf of the owner. `allowance(owner,spender)` reads the remaining permission. `transferFrom(from,to,amount)` is called by the spender to transfer tokens from the owner; it checks the balance and allowance and, in common implementations, decreases the allowance. Example: A approves a DEX for 100 tokens; the DEX calls `transferFrom(A,pool,60)`. A's balance decreases by 60, the pool receives 60 and the remaining allowance is 40. Approval does not transfer tokens by itself. Grant only the required permission, verify the spender and revoke unused permissions.

### Q16. Explain `mint()` and `burn()`. How do they affect total token supply?

**Model answer:**

Mint creates new tokens: the recipient's balance and `totalSupply` increase. Burn destroys tokens: the balance and `totalSupply` decrease. For example, if total supply is 1,000, minting 200 and burning 50 results in 1,150. In ERC-20, `Transfer` commonly records the zero address as `from` for minting and as `to` for burning. Minting must be permissioned and should enforce a cap if one exists. Burning must be performed by the owner or an authorized party. An ordinary transfer changes ownership but does not change total supply.

### Q17. Compare ERC-20, ERC-721 and ERC-1155 in terms of features, functions and use cases.

**Model answer:**

ERC-20 is fungible: each address has a balance; it provides functions such as `transfer`, `approve` and `transferFrom`, and is suitable for money or reward points. ERC-721 represents distinct NFTs: each token ID has separate ownership and functions such as `ownerOf`, `tokenURI` and `safeTransferFrom`; it suits certificates, tickets and unique items. ERC-1155 manages multiple IDs and quantities in one contract and supports `safeBatchTransferFrom`; it suits games with fungible gold and many item types. ERC-1155 can represent fungible, non-fungible and semi-fungible assets; each ID is not necessarily unique. All three standards define interfaces that make wallet/DApp integration easier.

### Q18. Explain the functions of `ownerOf()`, `balanceOf()` and `tokenURI()` in ERC-721.

**Model answer:**

`ownerOf(tokenId)` returns the address that owns a specific NFT (and reverts if it does not exist). `balanceOf(owner)` returns the number of NFTs held by an address. `tokenURI(tokenId)` returns the metadata URI, commonly JSON containing the name, description, image and attributes; it may use IPFS or an on-chain data URI. For example, if A owns IDs 1 and 2, then `ownerOf(1) = A` and `balanceOf(A) = 2`. `tokenURI(1)` can display a certificate, but the URI does not itself prove copyright or legal rights.

### Q19. Distinguish `transferFrom()` from `safeTransferFrom()` in ERC-721. What is the role of `onERC721Received()`?

**Model answer:**

`transferFrom(from,to,tokenId)` transfers an NFT when the caller is the owner, an approved address or an operator, but it does not check whether a receiving contract supports ERC-721. `safeTransferFrom` adds a check: if `to` contains code, it calls `onERC721Received(operator,from,tokenId,data)` and requires the selector `0x150b7a02`. If the receiver does not support the interface or the callback fails, the transaction reverts and the NFT is not transferred. This reduces the risk of NFTs becoming trapped in contracts that cannot release them. The callback is an external call, so reentrancy must still be considered.

### Q20. What is an ERC-4626 Vault? Distinguish `asset` and `share`, and explain `deposit()`, `mint()`, `withdraw()` and `redeem()`.

**Model answer:**

ERC-4626 standardizes tokenized vaults. The `asset` is the underlying token (for example, USDC); a `share` is an ERC-20 token representing an ownership fraction of the vault. Ignoring fees and rounding, share price is approximately `totalAssets/totalSupply`. `deposit(assets,receiver)` deposits a specified amount of assets and receives the calculated shares. `mint(shares,receiver)` requests a specified number of shares and pays the required assets. `withdraw(assets,receiver,owner)` withdraws a specified amount of assets and burns the required shares. `redeem(shares,receiver,owner)` burns a specified number of shares to receive assets. When the vault earns profit, assets per share may increase. The standard does not guarantee safety or profit.

### Q21. What is reentrancy? Explain its cause, consequences and the Checks–Effects–Interactions principle used to prevent it.

**Model answer:**

Reentrancy occurs when an external contract is called back into a function before the original call has completed, often because ETH is transferred before the balance is updated. The callback may withdraw repeatedly using stale state, drain funds or violate an invariant. CEI means: Checks—verify permissions and balances; Effects—update state first (for example, `balances[msg.sender] = 0`); Interactions—transfer ETH last and check success. Additional measures include `nonReentrant`, pull payments, callback testing and invariant testing. The 2016 DAO incident is an example.

### Q22. Explain access control in smart contracts. Compare OpenZeppelin's Ownable and AccessControl.

**Model answer:**

Access control restricts who can call sensitive functions such as mint, withdraw, upgrade or deregister. Ownable manages one owner through `onlyOwner` and is simple for small contracts. AccessControl manages multiple roles, such as `MINTER_ROLE`, `PAUSER_ROLE` and `DEFAULT_ADMIN_ROLE`, with role-specific grants/revocations; it suits more complex permission structures. Apply least privilege, check `msg.sender`/roles, protect initializers and use multisig/timelock for powerful permissions. Do not use `tx.origin` for authorization.

### Q23. Describe the basic architecture of a DApp consisting of a Frontend, Wallet, RPC and Smart Contract.

**Model answer:**

The frontend displays data and prepares transaction requests using the ABI and contract address. The wallet holds keys, connects to the network and signs messages/transactions; it must not expose keys to the frontend. RPC is the node interface for reading state (`eth_call`, `eth_getBalance`) and sending signed transactions. The smart contract executes business logic, stores state and emits events. A typical flow is: connect wallet, verify chain, read state → prepare/simulate a write → wallet signs → RPC submits → receive hash → wait for a successful receipt → read state again/update the UI. An indexer is optional for large historical queries.

### Q24. What are an AMM and a Liquidity Pool? Explain the constant-product model `x × y = k`.

**Model answer:**

An AMM prices and swaps tokens through a smart contract using pool reserves, without an order book. A liquidity pool holds `x` units of token X and `y` units of token Y supplied by LPs. Under the constant-product model, `x·y = k` (ignoring fees); the spot price of X in Y is `y/x`. When `Δx` is added, `y' = k/(x+Δx)`, so the amount of Y received is `y−y'`. For example, if `x=100`, `y=300` and 10 X is added, then `y' = 272.73` and the user receives 27.27 Y. A trade changes the reserve ratio and causes price impact. With a 0.3% fee, effective input is `0.997Δx`; LPs may earn fees but are exposed to IL.

### Q25. Distinguish Layer 1 and Layer 2. Explain the purpose of Rollups in blockchain scaling.

**Model answer:**

Layer 1 is the base blockchain, with consensus, transaction processing and security (for example, Bitcoin or Ethereum). Layer 2 processes most transactions outside L1 to reduce fees and increase throughput while using L1 for verification and settlement. A rollup receives/orders transactions through a sequencer, batches them, creates a state root and posts data/proofs to L1. Optimistic Rollups use fraud proofs and a challenge window; ZK Rollups use validity proofs. Data availability allows others to verify/reconstruct the state. A sidechain has its own validators and does not inherit L1 security in the same way as a rollup.

## Part 2. Analysis and application (Q26–Q50)

### Q26. A wallet reuses the same ECDSA nonce when signing two different messages. Analyze the risk to the private key and propose preventive measures.

**Model answer:**

For ECDSA, `s = k⁻¹(z + r·d) mod n`. Reusing nonce `k` for two different message hashes `z1` and `z2` produces signatures with the same `r`. The two equations can be combined to recover `k` and then the private key `d`. This exposes the private key, allows forged signatures and can cause loss of asset control. Prevent this by using RFC 6979 (deterministic nonce derived from the private key and message hash), tested cryptographic libraries and a CSPRNG if random nonces are used. Never reuse a nonce. If key exposure is suspected, move assets to a new secure key and stop using the old one. This is the ECDSA signing nonce, not Ethereum's transaction nonce.

### Q27. A Bitcoin transaction uses two UTXOs as inputs to pay a recipient. Explain how to determine the recipient output, change output and transaction fee, and describe how double spending is prevented.

**Model answer:**

Let the input UTXO values be `a` and `b`, the payment amount be `P` and the fee be `F`. Total input is `a+b`; the recipient output is `P`; the change output is `a+b−P−F`, if positive and above the dust threshold. `Fee = Σinputs − Σoutputs`; no separate fee output is created. Example: `a=0.4`, `b=0.3`, `P=0.5` and `F=0.0001 BTC` → change is `0.1999 BTC`. Nodes check that the outpoints exist and are unspent, signatures/scripts are valid, inputs are not duplicated and outputs do not create more value than the inputs. Consensus selects a valid chain; once confirmed, the two old UTXOs are spent and the new outputs enter the UTXO set. More confirmations reduce reorganization/double-spend risk.

### Q28. Compare Proof of Work, Proof of Stake and BFT consensus in terms of attack resistance, finality, operating costs and decentralization.

**Model answer:**

PoW: influence is based on hashrate and requires substantial hardware/electricity costs. It resists Sybil attacks through work; a majority attack requires significant resources. Finality is probabilistic. Participation is open, although mining pools may become concentrated. PoS: validators commit stake, earn rewards and may be slashed. Electricity costs are lower than PoW, but capital is required and stake concentration is a risk. Finality depends on the protocol; Ethereum has economic finality with a quorum. Classical BFT such as PBFT uses a validator set that votes. It tolerates `f` Byzantine validators with `N ≥ 3f+1` and provides deterministic finality once quorum and safety conditions are met; communication is commonly `O(n²)`, limiting validator-set scalability. PoS is a validator-selection/accountability mechanism, while BFT is a family of consensus protocols; they can be combined. Decentralization depends on the actual design and distribution of power.

### Q29. An Ethereum transaction reverts after several computational steps. Analyze what happens to state, event logs, nonce and gas fees.

**Model answer:**

If an Ethereum transaction has been included in a block and execution fails, all state changes made during execution (storage updates, value transfers, minting/burning) are rolled back. Event logs emitted within the reverted execution are removed. The sending EOA's nonce still increases by 1 because the transaction was included on-chain. The sender pays for the gas actually used, including work done before the failure. `REVERT` returns unused gas; an out-of-gas failure consumes the gas allocated to the relevant execution scope. The receipt has `status = 0` (reverted). The sender's balance still decreases by the fee even though the attempted transfer is reverted. A transaction that was never included in a block is different: its nonce/fee has not been recorded on-chain.

### Q30. Analyze the differences among `call()`, `delegatecall()` and `staticcall()`. Explain execution context, storage and security risks.

**Model answer:**

`call`: executes the target's code using the target's storage; at the target, `msg.sender` is the calling contract, and `msg.value` may be passed. Risks include callbacks/reentrancy; check the returned success flag. `delegatecall`: executes target code in the calling contract's context/storage/address and preserves the original call's `msg.sender` and `msg.value`. It is used by proxies but risks malicious code execution and storage collisions. `staticcall`: executes code in the target's context but prohibits state changes and logs; it cannot transfer value. It is suitable for reads but can still return incorrect data, revert or participate in read-only reentrancy. Low-level calls return `(success, returndata)`. Check results, restrict permissions and never delegatecall untrusted code.

### Q31. A smart contract uses a loop over the entire user list to distribute rewards. Analyze the risk of exceeding the Gas Limit and propose an alternative design.

**Model answer:**

A loop over `N` users has `O(N)` cost. When `N` is large, the gas requirement may exceed the block gas limit, making the reward function impossible to complete. One recipient's revert may also break the entire batch. Prefer pull-over-push: record each user's reward entitlement and let each user call `claimReward()` separately. Checks verify eligibility and the unclaimed amount; effects mark the reward as claimed; interactions transfer the token. Other options include bounded batches with a cursor or a Merkle root for large distributions, allowing users to claim with proofs. Test large datasets, prevent duplicate claims, ensure sufficient funds and use SafeERC20/nonReentrant where appropriate.

### Q32. A user has approved 1,000 tokens to a DEX. Analyze the risks if the DEX is attacked, explain allowance and propose ways to limit losses.

**Model answer:**

An approval of 1,000 tokens does not transfer funds immediately. It lets the spender call `transferFrom` up to the remaining allowance and the owner's balance. If the DEX/spender is compromised or its logic is exploited, the maximum amount that can be taken is `min(balance, remaining allowance)`. If the allowance remains active, tokens deposited later may also be at risk. For example, after swapping 300 tokens, the allowance commonly has 700 remaining. Limit losses by approving only what is needed for each operation, avoiding unlimited approvals, checking the router address, revoking unused permissions and monitoring Approval/Transfer events. If an incident is suspected, use a trusted tool to revoke the allowance. A revoke only takes effect once confirmed; it cannot reverse assets already lost.

### Q33. Analyze the ERC-20 approve race condition when changing an allowance from 100 to 200 tokens. Describe the front-running scenario and ways to reduce the risk.

**Model answer:**

ERC-20 `approve` sets an allowance; it does not add to or subtract from the old value. If a spender sees the owner changing the allowance from 100 to 200, the spender may use the old 100 before the approval transaction is confirmed. The new allowance is then set to 200 and can be spent as well, potentially allowing a total of 300 tokens to be spent if the owner has enough balance. Reduce the risk by setting the allowance to zero, waiting for confirmation, checking the amount already spent and then granting the new allowance. Alternatively, use supported increase/decrease allowance functions or approve only for a single operation. A previously used allowance cannot be revoked retroactively; zero-first approval reduces the race only when the intermediate result is checked.

### Q34. Describe the EIP-2612 Permit process. Explain the roles of the EIP-712 signature, nonce, deadline, `chainId` and verifying contract.

**Model answer:**

The owner signs EIP-712 typed data containing `owner`, `spender`, `value`, `nonce` and `deadline`. The domain separator includes name/version, `chainId` and `verifyingContract` to distinguish chains and contracts. A relayer or DEX submits `permit(owner,spender,value,deadline,v,r,s)`. The contract checks the deadline, current nonce, owner's signature and domain. If valid, it sets the allowance, increments the nonce and emits Approval. The nonce prevents signature reuse; the deadline limits validity; `chainId` and `verifyingContract` prevent replay in another domain. After permit, the spender can use `transferFrom`. The signer does not pay gas for the off-chain signature, but the on-chain permit transaction still costs gas, paid by its sender.

### Q35. An NFT is sent with `transferFrom()` to a contract that does not support receiving NFTs. Analyze the risk and explain how `safeTransferFrom()` and `onERC721Received()` handle it.

**Model answer:**

`transferFrom` can send an NFT to a contract that has no function to receive or release NFTs. Ownership changes, but the NFT may become trapped. `safeTransferFrom` checks whether the recipient address contains code. If it does, the token contract calls `onERC721Received` and requires the standard selector. If the receiver does not return the correct value or reverts, the transaction is rolled back and the sender remains the owner. For example, sending certificate ID 5 to a contract that does not support the ERC-721 Receiver interface may succeed with `transferFrom`, but should revert with `safeTransferFrom`. Verify the recipient and protect callbacks with CEI/guards where needed. `safeTransferFrom` does not guarantee that the receiving contract is trustworthy.

### Q36. Design a non-transferable student-certificate NFT system. Choose a suitable standard and describe minting permissions, token locking and metadata storage.

**Model answer:**

Use ERC-721 with EIP-5192 (Minimal Soulbound NFT). The university holds `MINTER_ROLE`. Each certificate has a unique token ID, and the student wallet is the owner. Verify student records before minting and prevent duplicate certificate IDs. Set `locked(tokenId) = true` and block transfers from any non-zero address to another non-zero address; allow minting and burning/revocation according to policy. Metadata may contain a certificate ID, issuing institution, date/type of certificate and document hash. Do not put raw grades, dates of birth or other sensitive data on-chain. `tokenURI` can return on-chain JSON or pinned IPFS content; keep private data off-chain and verify its hash. Provide `issue`, `verify` and `revoke` functions and issuance/revocation events. Include a process for revocation and reissuance after identity verification if a wallet is lost; certificates must not be tradeable.

### Q37. A blockchain game has 1,000 item types, each with a different quantity. Propose a token architecture and explain minting, batch transfers and ownership management.

**Model answer:**

Use ERC-1155. Each item type `i ∈ [1,1000]` has an ID and quantity, managed through `balanceOf(owner,id)`. A unique item can have a supply of 1; a fungible item type can be minted in multiple units under the same ID. `MINTER_ROLE` calls `mint`/`mintBatch(to,ids,amounts,data)` according to game rules and any supply limits. Players use `safeTransferFrom` or `safeBatchTransferFrom(from,to,ids,amounts,data)`, with checks for owner/operator permission and balance. `setApprovalForAll` grants operator permission. `uri(id)` provides metadata for each item type. ERC-1155 reduces deployment overhead and supports batches compared with many separate contracts. Validate array lengths, receiver callbacks and minting permissions; avoid excessively broad approvals.

### Q38. Analyze proxy upgradeability based on `delegatecall()`. Explain the roles of the proxy, implementation, storage layout and initializer.

**Model answer:**

A proxy has a fixed address, holds storage and forwards calls to an implementation through `delegatecall`. The implementation contains the logic. When executed through the proxy, it runs in the proxy's context, writes to the proxy's state and preserves `msg.sender`/`msg.value`. During an upgrade, the admin changes the implementation address; users continue interacting with the same proxy and data remains if the storage layout is compatible. The implementation constructor does not initialize proxy storage, so use a one-time, protected `initialize()` function. Use a standard proxy storage slot (for example, EIP-1967) to avoid collisions. Restrict upgrade permissions through multisig/timelock, validate the storage layout and test before changing code. Risks include malicious upgrades, an uninitialized proxy and storage collisions.

### Q39. A proxy is upgraded, but the new implementation changes the order of storage variables. Analyze the consequences and propose a safe upgrade procedure.

**Model answer:**

`delegatecall` reads storage according to the slots compiled into the implementation. For example, V1 may store `owner` in slot 0 and `totalSupply` in slot 1. If V2 reverses their order, its code may read `totalSupply` as `owner` or vice versa, corrupting balances, permissions or other state. Do not change the order or type of existing variables. Add compatible variables at the end of the layout or use namespaced storage; consider inheritance as well. Safe procedure: save the V1 layout, compare V2 with a storage-layout tool, test the upgrade on a copy of the state, verify invariants/permissions/balances, conduct review/audit, use multisig/timelock, upgrade and verify state afterward. Use a reinitializer only for new state if required; do not rerun the old initializer. Rolling back the logic does not guarantee recovery of state that has already been corrupted.

### Q40. An ERC-4626 Vault has 1,000 USDC and 1,000 shares. After earning a profit, total assets increase to 1,200 USDC. Calculate the value of each share and 100 shares, and explain the difference between `withdraw()` and `redeem()`. Ignore fees and rounding.

**Model answer:**

Initially, `totalAssets = 1,000 USDC` and `totalShares = 1,000`, so each share is worth 1 USDC. After the profit, `share price = 1,200/1,000 = 1.2 USDC/share`. Therefore, 100 shares are worth `100 × 1.2 = 120 USDC`. `redeem(100,receiver,owner)` burns exactly 100 shares and returns 120 USDC. `withdraw(120,receiver,owner)` requests exactly 120 USDC and burns `120/1.2 = 100` shares. A withdrawal of 100 USDC would require approximately 83.333 shares, ignoring rounding. `withdraw` fixes the asset amount; `redeem` fixes the share amount. A real implementation must apply the standard's rounding/fee rules and check liquidity.

### Q41. Analyze inflation/donation attacks against an ERC-4626 Vault when total assets and total shares are very small. Propose preventive measures.

**Model answer:**

When a vault is new and has very few assets/shares, the conversion formula `shares ≈ floor(assetsIn × totalShares/totalAssets)` is sensitive to direct asset transfers that do not mint shares. A donation increases the denominator/share price. A later depositor may receive very few or zero shares due to rounding, while the existing shareholder benefits from the increase in assets. This risk is concentrated in new vaults and small deposits. Mitigations include virtual assets/virtual shares with a decimals offset (as in OpenZeppelin), safe seed liquidity, a `minSharesOut` requirement or reverting if shares equal zero, preview checks and slippage limits, and tests for first deposits/donations/rounding. Do not assume direct transfers can always be blocked.

### Q42. A `withdraw()` function transfers ETH using `call()` before updating `balances[msg.sender]`. Identify the vulnerability, describe the reentrancy attack flow and rewrite the function using CEI.

**Model answer:**

The vulnerability is that `withdraw` calls the recipient before reducing `balances[msg.sender]`. If the recipient is a contract, its callback can re-enter and observe the old balance, allowing repeated withdrawals. Apply CEI: check the balance, set it to zero, then transfer the ETH and check the result. Example (assuming the contract inherits OpenZeppelin `ReentrancyGuard` and has a `balances` mapping):

```solidity
function withdraw() external nonReentrant {
    uint256 bal = balances[msg.sender];
    require(bal > 0, "No balance");
    balances[msg.sender] = 0;
    (bool ok, ) = msg.sender.call{value: bal}("");
    require(ok, "Transfer failed");
}
```

If `call` fails, `require` reverts and restores the balance; the guard blocks reentrancy. Test a receiving contract with a callback: it must not withdraw more than its recorded balance. Also test ordinary successful withdrawals and failed transfers. This is an illustrative function based on Session 8 slides, not a standalone contract.

### Q43. A contract uses `require(tx.origin == owner)` to protect a fund-transfer function. Explain how a malicious intermediary contract could exploit this condition and propose a fix.

**Model answer:**

In a transaction initiated by the owner, `tx.origin` remains the owner even when the call to the target contract passes through an intermediary contract. If the owner interacts with a malicious contract, that contract can call the fund-transfer function; `require(tx.origin == owner)` still passes even though the immediate caller is unauthorized. Replace it with `require(msg.sender == owner)` or a suitable `onlyOwner`/role check, because `msg.sender` is the immediate caller. For multisigs/smart accounts, authorize the correct governance contract address rather than forcing `tx.origin`. Test that an unauthorized intermediary contract's call reverts.

### Q44. Design a security test suite for EtherBank that includes unit tests, fuzz tests and invariant tests. Identify at least three safety properties to check.

**Model answer:**

Unit tests: deposits increase balances correctly; valid withdrawals return the right ETH and reduce balances; withdrawing more than the balance or withdrawing with no balance reverts; non-owners cannot change the owner; a receiver attempting reentrancy cannot withdraw beyond its entitlement; failed transfers restore state. Fuzz tests: vary amounts, signers, deposit/withdraw order and boundary inputs, then compare the contract with a ledger model. Invariant tests run randomized call sequences and check after each step: (1) total `balances` liabilities are no greater than the contract's actual ETH (equal in the lab model without forced ETH transfers); (2) each user's cumulative withdrawals do not exceed cumulative deposits; (3) ownership changes only through an authorized function; (4) balances are non-negative and no unauthorized withdrawal entitlement is created. Run Slither and test the CEI/nonReentrant patch. Test only on an authorized local network or testnet.

### Q45. (Advanced – DeFi) A lending protocol uses the spot price from a low-liquidity AMM. Explain how a flash loan could manipulate the price and propose a safer oracle design.

**Model answer:**

In a low-liquidity AMM, the spot price `y/x` is highly sensitive to reserve changes. If a lending protocol relies only on this price, flash-loan capital can temporarily distort the collateral price, causing an excessive borrowing limit or incorrect liquidation before the price returns to normal. A flash loan intensifies the risk because large capital needs to exist only within one transaction; the flash loan itself is not a vulnerability. Mitigations include an independent multi-source oracle such as Chainlink, a sufficiently long TWAP window, freshness/decimals/deviation checks, minimum-liquidity requirements and circuit breakers. Set conservative LTV and borrow caps. When data is abnormal, pause sensitive borrowing/liquidation operations under defined safety rules. Do not use the spot price of a small pool to determine borrowing power.

### Q46. A user provides liquidity to an ETH/USDC pool. When ETH's price rises sharply, explain how the AMM rebalances and analyze the cause of impermanent loss.

**Model answer:**

A 50/50 AMM uses `x·y=k` and prices ETH as `y/x`. When ETH rises in the external market, arbitrageurs buy ETH from the pool to bring its price into line with the new market price: the ETH reserve `x` decreases and the USDC reserve `y` increases. The LP holds less ETH than under HODL and therefore does not capture the full price increase. Example: initially 1 ETH = 1,000 USDC and the LP holds 1 ETH plus 1,000 USDC. If ETH rises fourfold, the pool rebalances, ignoring fees, to 0.5 ETH and 2,000 USDC, worth $4,000; HODL is worth $5,000. `IL = (4,000−5,000)/5,000 = −20%`; equivalently, `IL = 2√r/(1+r)−1`. IL means underperformance relative to HODL, not necessarily an absolute loss. Swap fees may offset it; if the price returns to its initial level, IL under this model returns to zero.

### Q47. Analyze a sandwich attack on a DEX. Explain the roles of slippage, transaction ordering and user-protection measures.

**Model answer:**

A sandwich attack is an MEV strategy based on transaction ordering: an attacker places a transaction before the victim's swap to move the price against the victim, then places another after the victim's transaction to capture the price difference. A wide slippage tolerance and a low-liquidity pool make the user more likely to receive fewer tokens than expected. If the result is below `amountOutMin`, the victim's transaction should revert. Mitigations include reasonable slippage/deadline settings, choosing sufficiently deep liquidity, private/protected transaction submission or batch auctions, and checking quotes and price impact. Slippage set too low may also cause failure during normal market volatility. MEV does not mean that every arbitrage is an attack.

### Q48. Design a DApp that issues ERC-20 tokens and certificate NFTs. Describe the process from wallet connection and data reading through transaction signing, RPC submission, receipt verification and UI update.

**Model answer:**

The frontend uses the ABI/address of the ERC-20 and certificate NFT (ERC-721/SBT if required). Connect the wallet through EIP-1193/wagmi, obtain the account and verify the Chain ID. Read `balanceOf`, `totalSupply`, `ownerOf` and `tokenURI` through `publicClient.readContract`/`eth_call`. For issue/mint, validate input and role permissions, call `simulateContract`, prepare the request and let the wallet sign and submit `writeContract` through RPC. Never put a private key in the frontend. Receive the transaction hash and display a pending status; wait for the receipt. If successful, read state again and process `Transfer`/`Issued` events to update the UI. If reverted, display the error and do not increase the displayed balance. Events/indexers support history queries. Restrict mint permissions, protect private metadata and verify the correct contract/network.

### Q49. Analyze a UserOperation flow in ERC-4337. Explain the roles of Smart Account, Bundler, EntryPoint and Paymaster, and compare it with a traditional EOA transaction.

**Model answer:**

ERC-4337 uses a Smart Account to implement custom validation and execution logic. The user creates/signs a UserOperation containing `sender`, `nonce`, `callData`, gas parameters, signature and optional paymaster information. A Bundler collects and simulates/checks UserOperations, then submits a transaction calling `EntryPoint.handleOps`. EntryPoint coordinates `validateUserOp`, verifies the Paymaster if present, executes the account call, calculates fees and compensates the bundler. A Paymaster may sponsor gas or charge according to its policy; not every UserOperation is gasless. A traditional EOA signs a transaction directly, uses protocol nonce/signature rules and usually pays native gas itself. A Smart Account can support batching, recovery, session keys and gas sponsorship depending on its code. Risks include validation logic, modules/upgrades and bundler/paymaster dependencies; prevent replay and verify permissions.

### Q50. Compare Optimistic Rollups and ZK Rollups in terms of state verification, fraud/validity proofs, withdrawal time, Data Availability and security risks.

**Model answer:**

An Optimistic Rollup processes transactions outside L1, posts batches/state commitments, assumes they are valid and allows challenges through fraud proofs. Withdrawals through the canonical bridge commonly wait about seven days. A ZK Rollup posts a validity proof showing that the state transition is correct, which L1 verifies. Withdrawals are usually faster after proof verification, but the prover is complex and resource-intensive. Both need Data Availability so others can reconstruct and verify the state; a state root alone is insufficient. Shared risks include a centralized sequencer/censorship, bridges, upgrade permissions and DA. Optimistic Rollups depend on the dispute mechanism and active challengers; ZK Rollups depend on soundness, the verifier/circuit and any setup assumptions. Fast withdrawals may use third-party liquidity but do not remove the challenge window. Validium stores DA off L1 and therefore has different trust assumptions.

## Part 3. Smart-contract design (Q51–Q62)

### Q51. Design an escrow-payment smart contract.

An e-commerce marketplace wants to hold the buyer's funds until the goods have been successfully delivered. Design the smart-contract process from order creation and escrow funding through delivery confirmation, seller payout, refund or dispute resolution.

**Requirements:** Identify the parties, order states, main functions, payment conditions and dispute-handling process.

**Model answer:**

**1. Parties and objective (0.2 points):** Buyer, seller, platform/arbitrator and, if applicable, delivery service. The objective is to hold the payment in escrow until delivery is confirmed and protect both parties.

**2. Business process (0.4 points):** The buyer creates an order specifying the seller, stablecoin, price, deadline and delivery conditions; the buyer approves and funds the full amount. The seller ships the goods and submits a document hash. The buyer confirms receipt, and the contract releases the funds to the seller. If delivery is late or the goods do not meet the agreed quality, the buyer opens a dispute. The arbitrator reviews the evidence and decides whether to pay the seller, refund the buyer or split the funds under the agreement. If the response deadline expires, apply the agreed timeout; do not assume delivery without evidence.

**3. States (0.2 points):** `Created → Funded → Shipped → Delivered/Confirmed → Released`; alternative branch: `Disputed → Released/Refunded/Settled`. `Created` or `Funded` may move to `Cancelled/Refunded` under the agreed deadline. Final states cannot be reopened.

**4. Functions and conditions (0.3 points):** `createOrder(seller,amount,deadline)`; `fund(id)`—buyer only, order must be `Created`, exact amount required; `markShipped(id,proofHash)`—seller only, order must be `Funded`; `confirmDelivery(id)`—buyer only, order must be `Shipped`; `release(id)`—only after confirmation; `openDispute(id)`—by an eligible party within the deadline; `resolve(id,buyerAmount,sellerAmount)`—arbitrator only, state must be `Disputed`, and the total must not exceed escrow; `refundExpired(id)`—under the defined conditions. Emit events at each step and store paid/refunded flags to prevent duplicate payouts.

**5. Flow of funds/assets (0.2 points):** Buyer → Escrow through `transferFrom`; funds are locked by `orderId` and sent to the seller on release or to the buyer on refund. If split, total payout must equal the escrow amount. Do not mix funds between orders.

**6. Risks and security (0.2 points):** Fake documents/incorrect oracle data, disputes, admin abuse, reentrancy and duplicate release. Use signed confirmations/evidence, role-based permissions and multisig for arbitrators, CEI, SafeERC20, `nonReentrant`, state checks and timeouts. Do not store raw personally identifiable information (PII) on-chain.

### Q52. Design a smart contract for accounts payable and invoice payments.

Company A purchases raw materials from Company B with a 30-day payment term. Design a smart-contract system to record invoices, confirm payment obligations, track due dates and make payments when the conditions are met.

**Requirements:** Describe invoice verification, debt management, late-payment handling and prevention of duplicate payments.

**Model answer:**

**1. Parties and objective (0.2 points):** A is the buyer/debtor; B is the supplier/creditor; authorized accounting staff or verifiers may participate. The objective is to record 30-day payables and pay each invoice correctly without duplication.

**2. Business process (0.4 points):** B creates an invoice with a unique `invoiceId`/hash, amount, currency, delivery information and due date (30 days from the agreed reference date). A reviews and accepts the invoice; the contract records the outstanding obligation. A deposits funds or approves and pays before/on the due date. Partial payments may be supported if agreed, with the outstanding amount updated. If the due date passes and debt remains, the invoice becomes `Overdue`; interest/penalties are recorded if provided by the terms. A disputed invoice enters `Disputed` and may be amended/cancelled only with approval from both parties or an arbitrator.

**3. States (0.2 points):** `Issued → Accepted → PartiallyPaid → Paid`; `Accepted/PartiallyPaid → Overdue` after the due date; `Disputed/Cancelled` under the rules. An overdue invoice can become `Paid` after full payment. Late status can also be derived from timestamps.

**4. Functions and conditions (0.3 points):** `issueInvoice(id,amount,dueDate,hash)`—B only, new ID; `acceptInvoice(id)`—A only; `payInvoice(id,amount)`—accepted invoice with outstanding balance, `amount ≤ outstanding`, not `Cancelled` or `Disputed`; `markOverdue(id)` after the due date; dispute/resolve/cancel functions according to permissions. Update `paidAmount` before transferring tokens; if the transfer fails, revert. The contract cannot automatically take funds from A unless A has a balance/allowance or has deposited funds in advance.

**5. Flow of funds/assets (0.2 points):** A → B in stablecoins, either directly through `transferFrom` or from A's deposited balance. `outstanding = invoiceAmount + validPenalty − paidAmount`. When it reaches zero, the invoice is `Paid`. Never charge the same invoice twice.

**6. Risks and security (0.2 points):** Duplicate IDs, repeated payments, insufficient funds, incorrect documents and unauthorized amount changes. Use unique hashes, state/outstanding-balance checks, CEI/SafeERC20, access control and audit events. Late penalties and legal remedies must follow the actual contract. A keeper only triggers a function; it does not create funds.

### Q53. Design a collateralized-lending smart contract.

A DeFi lending platform allows customers to deposit ETH as collateral and borrow stablecoins. Design the process for depositing collateral, determining borrowing capacity, disbursing the loan, accruing interest, repaying the loan and liquidating a position when collateral falls below the safety threshold.

**Requirements:** Identify business functions, collateral ratios, price-oracle sources and liquidation conditions.

**Model answer:**

**1. Parties and objective (0.2 points):** Borrower, lender/liquidity pool, oracle, liquidator and administrator responsible for parameters. The goal is to lend stablecoins against overcollateralized ETH and protect solvency.

**2. Business process (0.4 points):** The borrower deposits ETH and the oracle supplies a validated price. `CollateralValue = ETH × price`; maximum borrowing capacity is `CollateralValue × LTVmax − existing debt`. The borrower may borrow stablecoins if the post-borrow health factor is safe and the pool has sufficient liquidity. Interest accrues over time through a rate index. The borrower repays principal plus interest. Collateral can be withdrawn only if the health factor remains safe after withdrawal or the debt is zero. If `HF < 1`, a liquidator repays part/all of the debt and receives the corresponding collateral plus a defined bonus. Track bad debt if prices fall too quickly.

**3. States (0.2 points):** `NoPosition → Collateralized → ActiveDebt → Repaid/Closed`; `ActiveDebt → Liquidatable (HF < 1) → PartiallyLiquidated/Closed`. The health factor is calculated dynamically and does not need to be stored as a fixed state.

**4. Functions and conditions (0.3 points):** `depositCollateral()` payable; `borrow(amount)` checks oracle data, liquidity, LTV and HF; `accrueInterest()`; `repay(amount)`; `withdrawCollateral(amount)` checks position health; `liquidate(user,repayAmount)` only if `HF < 1`, subject to close-factor/bonus limits and remaining collateral. Admin parameter changes require appropriate permissions/timelock. Example: $2,000 collateral with `LTVmax = 60%` permits a maximum $1,200 loan; with `LT = 80%`, `HF = 1.33`. If collateral falls to $1,400, `HF = 0.933`, so the position is liquidatable.

**5. Flow of funds/assets (0.2 points):** Borrower → ETH vault; pool → borrower in stablecoins; repayment → pool (principal and interest, allocated under the protocol rules). Liquidator → pool in stablecoins to repay debt; vault → liquidator in the corresponding ETH collateral. Any surplus belongs to the borrower.

**6. Risks and security (0.2 points):** Oracle manipulation, incorrect liquidation, depleted liquidity, rounding/decimals and reentrancy. Use multi-source oracles/TWAP, freshness/deviation checks, circuit breakers, sensible LTV/LT values, borrow caps, SafeERC20/CEI/`nonReentrant`, fuzz testing and debt/collateral invariants.

### Q54. Design a flight-delay insurance smart contract.

An insurance company wants to pay compensation automatically if a flight is delayed by more than three hours. Customers purchase insurance using stablecoins before departure. Design the process for purchasing the policy, recording it, receiving flight data, verifying the condition and automatically paying compensation.

**Requirements:** Explain the Oracle's role, off-chain data authentication, compensation-fund management and prevention of duplicate claims.

**Model answer:**

**1. Parties and objective (0.2 points):** Insurance company, customer, flight-data oracle and optional keeper. Pay compensation in stablecoins if the flight is delayed by more than three hours under the specified policy terms.

**2. Business process (0.4 points):** The insurer funds a reserve and publishes the premium/payout. The customer purchases before `scheduledDeparture`; the contract records `policyId`, `flightId`, scheduled time, amount and beneficiary address. The contract reserves the full payout for the policy. After the flight, the oracle provides `actualDeparture` (or arrival time; the contract must specify one consistently) and attests to the `flightId`. Calculate `delay = actual − scheduled`; if it exceeds 10,800 seconds, the policy is eligible; otherwise, it expires without payout. A keeper or customer calls `claim`. Missing or conflicting data enters review/dispute under the deadline and cancellation terms.

**3. States (0.2 points):** `Active → AwaitingOracle → Eligible → Paid`, or `NotEligible/Expired`; a `Disputed/Cancelled` branch may apply under the terms. `Paid` is final.

**4. Functions and conditions (0.3 points):** `fundReserve(amount)`—insurer; `buyPolicy(flightId,...)`—before departure and only if premium and reserve requirements are met; `submitFlightData(id,...)`—authorized oracle only, with signature/timestamp/replay checks; `evaluate(id)` after data is final; `claim(id)`—beneficiary or keeper may trigger payment to the correct beneficiary, only if `Eligible` and unpaid; `resolveDispute` under authorized permissions. Set `paid` before transferring funds; each policy can be paid only once.

**5. Flow of funds/assets (0.2 points):** Customer → premium pool; insurer → reserve pool; if eligible, reserve pool → beneficiary for the promised payout, and the reserve is released after settlement. Never disburse more than the reserve.

**6. Risks and security (0.2 points):** Incorrect/fake oracle data, flight schedule changes, repeated data, insufficient reserves and duplicate claims. Use multiple sources/attestations, UTC timestamps and flight/date IDs, deadlines, nonces, reserve management, CEI/SafeERC20 and roles. Define rules for cancellations and legal constraints. A smart contract requires a transaction to be called; it does not execute itself spontaneously.

### Q55. Design a milestone-based delivery-payment smart contract.

An importer signs a contract to purchase 1,000 products, paying 30% when the contract is signed, 40% when the goods arrive at the warehouse and 30% after quality inspection. Design a smart-contract process that releases funds automatically at each milestone.

**Requirements:** Identify contract states, confirmation conditions for each milestone, the parties' permissions and handling of goods that fail quality inspection.

**Model answer:**

**1. Parties and objective (0.2 points):** Importer/buyer, supplier/seller, warehouse/logistics provider, inspector and arbitrator. Pay for 1,000 products in three milestones: 30%–40%–30%.

**2. Business process (0.4 points):** The parties agree on total contract value `V`, quantity/quality criteria and deadlines; the buyer deposits `V` into escrow (assuming full funding). Once the contract is validly signed, release `0.3V`. When the goods arrive at the warehouse and the required 1,000 units (or the quantity specified in the contract) are confirmed, the warehouse signs the evidence and the buyer confirms receipt; release `0.4V`. After the inspection passes, release the final `0.3V`. If goods are missing or fail inspection, lock the unpaid balance and open a dispute. The parties may agree on repair/replacement, a price reduction or a refund. Amounts already paid are not automatically reversed; the agreement needs off-chain recovery/guarantee provisions.

**3. States (0.2 points):** `Created → Funded → ContractSigned/FirstPaid → WarehouseConfirmed/SecondPaid → QualityApproved → Completed`; alternative branch: `FailedInspection/Disputed → Settled/Refunded`. Store `paid[3]` or a bitmap so each milestone is paid only once.

**4. Functions and conditions (0.3 points):** `createContract(V,qty,deadlines)`; `fund()`; `confirmSigning()` by both parties; `confirmArrival(proofHash,qty)` by logistics/buyer under the defined permissions; `confirmQuality(proofHash,result)` by the designated inspector; `releaseMilestone(i)` only if evidence is valid, the previous milestone is complete and `paid[i]` is false; `dispute/resolve/refundRemaining` under permissions and deadlines. Apply CEI before transfers.

**5. Flow of funds/assets (0.2 points):** Buyer → escrow `V`; escrow → seller `0.3V + 0.4V + 0.3V` at the milestones. The unreleased balance is refunded to the buyer or split after a dispute. Total spending must not exceed `V`; handle rounding differences in the final milestone.

**6. Risks and security (0.2 points):** Fake documents, collusion with the inspector, duplicate payments, incorrect deadlines/quality and locked funds. Authenticate signers/signatures, hash documents, apply role permissions, multisig/arbitration and timeouts, use SafeERC20/`nonReentrant`, emit events and define a legal process.

### Q56. Design an investment-fund smart contract using an ERC-4626 Vault.

An investment fund lets investors deposit USDC and receive Share Tokens representing their ownership percentage in the fund. The fund's asset value changes with investment performance. Design the process for deposits, share issuance, asset-value updates, withdrawals and profit allocation.

**Requirements:** Explain `deposit()`, `mint()`, `withdraw()`, `redeem()`, share pricing and liquidity management.

**Model answer:**

**1. Parties and objective (0.2 points):** Investors, a vault managing USDC, strategy manager, custodian/oracle if applicable and administrator. ERC-20 shares represent a fraction of net assets, and profits are reflected proportionally in share value.

**2. Business process (0.4 points):** The investor approves USDC and calls `deposit` for assets or `mint` for a specified number of shares. The vault invests under an approved strategy. `totalAssets` includes idle cash plus strategy assets valued under the valuation policy, less relevant liabilities. Profit increases assets per share; losses decrease it. For withdrawal, the investor uses `withdraw` or `redeem`, and the vault retrieves liquidity where possible. If liquidity is limited, publish limits through `maxWithdraw`/`maxRedeem` or a periodic withdrawal process. Example: 1,000 USDC/1,000 shares grows to 1,200 USDC; 100 shares are worth 120 USDC.

**3. States (0.2 points):** `Active` (deposits/redemptions), `Paused` (sensitive operations stopped), `WithdrawalLimited` (insufficient liquidity) and `Closed/Liquidating` when the fund ends. Pausing must not be used to arbitrarily seize withdrawal rights.

**4. Functions and conditions (0.3 points):** `deposit(assets,receiver)` mints the corresponding shares; `mint(shares,receiver)` receives the required assets; `withdraw(assets,receiver,owner)` burns the required shares; `redeem(shares,receiver,owner)` returns assets for the specified shares. Also implement `totalAssets()`, `convertToShares()`, `convertToAssets()`, `preview*` and `max*`. The manager may allocate/rebalance only within approved limits and permissions; update NAV using verified data. For `A = totalAssets` and `S = totalSupply`, shares are approximately `assets × S/A` and assets are approximately `shares × A/S` when `A,S > 0`; handle rounding, initial deposits, fees and slippage under the standard.

**5. Flow of funds/assets (0.2 points):** Investor → vault in USDC → strategy within defined limits; strategy → vault with principal/profit; vault → investor on share burn. Profit is reflected in NAV/share; there is no need to loop through all investors to distribute it. Never pay more than available assets/liquidity.

**6. Risks and security (0.2 points):** Donation/inflation attacks, incorrect valuation, strategy losses, illiquidity and admin abuse. Use virtual shares/assets, `minSharesOut`, independent oracles, strategy caps/whitelists, multisig/timelock, SafeERC20/CEI and `totalAssets`/share-accounting invariants. ERC-4626 does not guarantee profit.

### Q57. Design a crowdfunding smart contract.

A startup wants to raise 500,000 USDC over 60 days. If the goal is reached, the startup receives the funds; otherwise, investors can claim refunds. Design the contribution, goal-checking, campaign-finalization, fund-release and refund process.

**Requirements:** Define campaign states and the `contribute()`, `finalize()`, `claimRefund()` and `withdrawFunds()` functions, and explain how unauthorized withdrawals are prevented.

**Model answer:**

**1. Parties and objective (0.2 points):** Startup/beneficiary, contributors and crowdfunding contract. Raise 500,000 USDC in 60 days; release funds only if the target is reached.

**2. Business process (0.4 points):** Initialize `goal = 500,000 × 10^6` (assuming USDC has 6 decimals), `deadline = start + 60 days` and a fixed beneficiary. Contributors approve and call `contribute` before the deadline; record `contribution[user]` and `totalRaised`. After the deadline, anyone can call `finalize`: if `totalRaised ≥ goal`, state becomes `Successful`; otherwise, `Failed`. If successful, the beneficiary calls `withdrawFunds` once. If failed, each contributor calls `claimRefund` to recover their contribution. This design assumes no early termination; if overfunding is capped, that rule must be defined at initialization.

**3. States (0.2 points):** `Funding → Successful → Withdrawn`, or `Funding → Failed`. Each contributor has a `refunded/claimed` flag (or their contribution is set to zero). No contributions after the deadline and no repeated finalization.

**4. Functions and conditions (0.3 points):** `contribute(amount)` requires `amount > 0`, `Funding`, `block.timestamp < deadline`; receive USDC and update the actual amount received. `finalize()` requires `Funding` and `timestamp ≥ deadline`. `claimRefund()` requires `Failed` and `contribution[msg.sender] > 0`; set the contribution to zero before transfer. `withdrawFunds()` requires the fixed beneficiary, `Successful` and not previously withdrawn; set `Withdrawn` before transfer. Admins cannot withdraw campaign funds before success.

**5. Flow of funds/assets (0.2 points):** Contributors → contract. If the target is met, contract → startup; otherwise, contract → each contributor. Total refunds must not exceed `totalRaised`, and do not use an unbounded payout loop. Use the campaign ledger; unsolicited transfers are not contributions.

**6. Risks and security (0.2 points):** Unauthorized withdrawals, repeated refunds, reentrancy, loop-based DoS, incorrect decimals and failure by the startup to meet off-chain promises. Fix the beneficiary/roles, use CEI/SafeERC20/`nonReentrant`, pull refunds, emit events and test goal/deadline boundaries. Off-chain obligations need legal terms.

### Q58. Design a smart contract for fractional real-estate investment rights.

A company wants to raise funds for a property worth VND 20 billion by issuing tokens representing investors' economic interests. Design the token issuance, investor verification, distribution, rental-income collection and profit allocation according to ownership share.

**Requirements:** Choose a token standard, design permissions, define profit distribution and control transfers under applicable law.

**Model answer:**

**1. Parties and objective (0.2 points):** Company/SPV holding the asset, custodian, KYC-approved investors, rental manager/auditor, contract and relevant legal authorities. The token represents economic rights in a VND 20 billion property; it is not automatically a property title.

**2. Business process (0.4 points):** The SPV establishes legal rights and distribution terms. Design a permissioned ERC-20; for example, 2 million tokens at a nominal value of VND 10,000 each (assuming the entire VND 20 billion is tokenized). Investors complete KYC/AML and their addresses are whitelisted. They contribute through an approved payment method and receive tokens according to their subscriptions. Transfers are restricted to eligible wallets. The company collects rent off-chain, verifies net revenue after expenses and funds a stablecoin distribution pool. Use a snapshot/checkpoint at each record date; investors claim according to the balance held at that date. On sale of the property or project termination, distribute proceeds under the legal agreement.

**3. States (0.2 points):** `Offering → Active → Closed/Liquidating`; investor status `PendingKYC/Whitelisted/Revoked`; distribution period `Pending → Funded → Claimable/Closed`. Revocation must follow the rules and must not arbitrarily confiscate assets.

**4. Functions and conditions (0.3 points):** `approveInvestor/revokeInvestor`—compliance role; `subscribe(amount)`—whitelisted address and within cap; `mint`—issuer only; `transfer` checks that both `from` and `to` are eligible (with controlled mint/burn exceptions); `fundDistribution(period,amount)`—fund role; `setRecordDate/snapshot`; `claimDividend(period)` checks snapshot entitlement, unpaid status and funded period; `redeem/liquidate` under legal terms. `D_i = netDistribution × balance_i(snapshot)/eligibleSupply(snapshot)`, with rounding and residual handling.

**5. Flow of funds/assets (0.2 points):** Investor → SPV/escrow through an approved process → real asset; SPV → investor token. Tenant → SPV off-chain → verified profit pool → investor through claims. Conversion between VND and stablecoins requires an authorized exchange-rate and payment process.

**6. Risks and security (0.2 points):** RWA without real backing, legal/custody risks, oracle/exchange-rate risk, KYC, duplicate distributions and governance. Audit the asset, use legal contracts, verify reports, use snapshots to prevent duplicate claims, multisig, SafeERC20/CEI and keep PII off-chain.

### Q59. Design an automated payroll smart contract.

A company pays 100 employees monthly in stablecoins. Design a smart-contract system to manage the employee list, salaries, payroll periods, payroll funding and each employee's salary withdrawal.

**Requirements:** Propose employee-registration, funding and payroll-period confirmation functions, `claimSalary()`, and handling of termination, salary changes or insufficient funds.

**Model answer:**

**1. Parties and objective (0.2 points):** Employer/HR, finance/payroll administrator, 100 employees and the contract. Pay stablecoin salaries accurately each month; let each employee claim individually and prevent duplicate withdrawals.

**2. Business process (0.4 points):** HR registers each wallet, salary and effective date. Finance confirms the payroll period and creates an entitlement for each employee based on the salary/adjustments approved for that period; the employer funds the full payroll. Once the payroll is locked and the payment date arrives, each employee calls `claimSalary(period)`. Salary changes apply only to future periods or through a clearly defined settlement. On termination, calculate salary through the termination date and preserve already-earned claims. If funds are insufficient, do not open the claim period until fully funded (assuming partial payments are not supported); notify finance to add funds.

**3. States (0.2 points):** Employee: `Active/Inactive`. Payroll period: `Draft → Confirmed → Funded → Claimable → Closed`; if underfunded, `FundingPending`. Each employee's claim: `Unclaimed/Claimed`. A period may close when all entitlements are paid or under the published rules.

**4. Functions and conditions (0.3 points):** `addEmployee(addr,salary)`—HR only; `updateSalary(addr,new,fromPeriod)`; `deactivateEmployee(addr)`; `fundPayroll(amount)`—finance; `confirmPeriod(period,entitlements)` checks that the period is not locked and stores a snapshot/mapping or Merkle root; `openClaims(period)` only when due and fully reserved; `claimSalary(period[,proof])` only by an entitled employee who has not claimed, setting `claimed` before transfer. A rescue function may withdraw only surplus funds outside liabilities, never reserved payroll. Do not loop through all employees to pay them in one transaction.

**5. Flow of funds/assets (0.2 points):** Employer → payroll contract's stablecoin pool; when claimed, contract → each employee for the exact entitlement. Reserve funds by period; total payments must not exceed that period's pool, and one period's funds must not be used for another.

**6. Risks and security (0.2 points):** Salary disclosure, HR data manipulation, insufficient funds, wrong addresses, duplicate claims and DoS. Separate HR/finance roles, use multisig approval, make snapshots immutable after confirmation, use pull claims and CEI/SafeERC20, and test total liabilities. Blockchain is public: minimize personal data and use commitments/privacy solutions where suitable; a Merkle proof does not make the salary amount secret by itself.

### Q60. Design a DAO treasury-management smart contract.

A DAO has a budget of 1 million USDC. Members can propose expenditures and vote before funds are released. Design proposal creation, voting-power verification, voting, outcome determination and payment execution.

**Requirements:** Define voting power, quorum, voting period, timelock, duplicate-execution prevention and emergency-pause authority.

**Model answer:**

**1. Parties and objective (0.2 points):** DAO members/delegates, Governor, Timelock, Treasury holding 1 million USDC and a guardian with limited pause authority. Funds may be released only after a valid proposal and vote.

**2. Business process (0.4 points):** A member meeting `proposalThreshold` creates a proposal specifying recipient, amount, purpose and calldata/hash. After `votingDelay`, voting power is fixed at a snapshot/checkpoint and `votingPeriod` begins. Each address votes using the fixed voting power. At the end, check quorum and the support ratio under the rules. If passed, queue the proposal in Timelock; after the delay, execute the exact approved payment. Otherwise, mark it `Defeated`. The guardian may pause/cancel only under emergency conditions and cannot approve spending independently.

**3. States (0.2 points):** `Pending → Active → Succeeded → Queued → Executed`, with branches `Defeated/Cancelled/Expired`. Treasury state is `Active/Paused`. Each proposal ID is unique and can be executed only once.

**4. Functions and conditions (0.3 points):** `propose(to,amount,descriptionHash)` requires voting power ≥ threshold; `castVote(id,support)` only during the voting period and subject to one-vote/change-vote rules, using `getPastVotes`; `finalize/state(id)` after the period; `queue(id)` only for `Succeeded`; `execute(id)` only after the Timelock delay, if not already executed, `amount ≤ availableBudget` and calldata matches; `emergencyPause` only by guardian/multisig under limited conditions, with an unpause process. Example parameters: quorum = 20% of total voting power, pass if for > against, Timelock = 48 hours. These are illustrative; the question does not prescribe them.

**5. Flow of funds/assets (0.2 points):** Treasury holds 1 million USDC → recipient receives funds only under an approved proposal. Record executed spending and remaining budget. If multiple proposals pass, reserve/check the budget at execution to prevent overspending.

**6. Risks and security (0.2 points):** Flash-loan governance, vote buying, low-turnout capture, admin manipulation and replayed execution. Use ERC20Votes checkpoints, delay/quorum/timelock, multisig, proposal hashes, CEI/SafeERC20 and an invariant that no payment occurs outside an approved proposal. The guardian must not have unrestricted withdrawal power.

### Q61. Design a cross-border trade-payment smart contract.

A Vietnamese company imports goods from an overseas supplier and wants to pay in stablecoins after shipping documents are verified. Design the process for locking funds, checking documents, confirming delivery and releasing payment to the exporter.

**Requirements:** Analyze the roles of the parties, an Oracle or verification organization, exchange-rate risks, legal compliance and dispute resolution.

**Model answer:**

**1. Parties and objective (0.2 points):** Vietnamese importer, foreign exporter, bank/PSP or authorized conversion provider, logistics provider, oracle/document verifier and arbitrator. Pay in stablecoins only after the document set is valid and delivery conditions are confirmed.

**2. Business process (0.4 points):** The parties agree on the contract, price/currency, stablecoin/chain, Incoterms, documents (invoice, bill of lading, delivery certificate) and deadlines. Complete KYC/AML and compliance checks. The importer deposits valid stablecoins into escrow. The exporter ships the goods and submits document hashes. The verifier checks the originals and signs an attestation linked to `orderId`, hash and timestamp. Once conditions are met, the buyer confirms or a keeper triggers release under the rules. Missing/invalid documents open a dispute; the arbitrator decides on refund or split settlement. Apply the agreed timeout if a deadline expires.

**3. States (0.2 points):** `Created → Compliant/Funded → Shipped → DocumentsSubmitted → Verified → Released`; alternative branch: `Disputed → Settled/Refunded`; `Expired` under defined conditions.

**4. Functions and conditions (0.3 points):** `createTrade(...)`; `fund(id)`—importer only and after KYC/amount checks; `submitDocuments(id,hash)`—exporter only; `verifyDocuments(id,attestation)`—authorized verifier only, with signature/nonce/deadline checks; `confirmDelivery(id)` under defined permissions; `release(id)` only if `Verified`, all conditions are met and payment has not occurred; `dispute/resolve/refundExpired` under permissions. If priced in VND/USD, specify the exchange-rate oracle, price-lock time, depeg limits and treatment of exchange-rate differences before funding.

**5. Flow of funds/assets (0.2 points):** Importer converts/deposits stablecoins through a lawful channel → escrow → exporter on release. The exporter may convert to fiat through an authorized channel. Allocate network/conversion fees under the contract; refunds go back to the importer. Do not assume a stablecoin is always worth exactly USD 1.

**6. Risks and security (0.2 points):** Exchange-rate/depeg risk, issuer freezing, fake oracle/documents, wrong chain, sanctions/KYC/AML and cross-border payment regulations. Define pricing and conditions, use an independent verifier, roles/multisig, replay protection, CEI/SafeERC20, off-chain storage for sensitive data and legal/arbitration procedures. This is an academic design and does not claim that stablecoin payments are legally permitted in Vietnam.

### Q62. Design a digital-bond issuance and payment smart contract.

A company issues a 12-month digital bond, pays interest every three months and repays principal at maturity. Design issuance, distribution, holder management, periodic interest payments and principal repayment.

**Requirements:** Define the bond data structure, interest calculation, record dates, payment source, transfer restrictions and handling of issuer insolvency.

**Model answer:**

**1. Parties and objective (0.2 points):** Issuer, eligible investors, registrar/custodian, paying agent and verifier/bondholder representative. Issue a 12-month digital bond with quarterly coupons and principal repayment at maturity.

**2. Business process (0.4 points):** Initialize a series with face value `F`, issue date, 12-month maturity, annual coupon rate `r`, four record/payment dates, cap, currency and transfer terms. Investors complete KYC, subscribe/purchase and receive tokens representing face value. On each record date, snapshot the number of tokens `n_i` using a checkpoint. The issuer funds the coupon pool before the payment date. For a fixed quarterly coupon, `C_i = n_i × F × r/4` (assuming equal periods; use the contract's day-count convention if periods differ). Investors claim each coupon. At maturity, the issuer funds principal, the holder entitlement is snapshotted, and holders redeem principal; tokens are burned or marked as settled. Pay the final coupon separately and prevent duplicate payment. If the issuer fails to fund an overdue payment, mark `Default`, record the unpaid obligation, pause redemption if necessary and follow the bond terms and bondholder-representative process.

**3. States (0.2 points):** `Offering → Active → Matured → Redeemed/Closed`, with `Default/Restructuring` branches. Each coupon period has `Unfunded → Funded → Claimable → Paid/Closed` per holder; principal is `Unclaimed/Claimed`.

**4. Functions and conditions (0.3 points):** `createSeries(params)`—issuer; `whitelistInvestor()`; `subscribe(qty)` during offering, subject to cap and KYC; transfers only between eligible investors; `snapshotCoupon(period)` at the fixed record point; `fundCoupon(period,amount)`—issuer; `claimCoupon(period)`—holder at the record date, after due date, not previously claimed and with sufficient reserve; `fundPrincipal()`; `redeem(qty)` after maturity, for eligible holders, unpaid and sufficiently funded, burning before transfer; `markDefault()` after an overdue funding failure. Do not allow the issuer to change coupon/rate/maturity arbitrarily. A transfer-restricted ERC-20 may represent one series; ERC-1155 may be used for multiple series.

**5. Flow of funds/assets (0.2 points):** Investor → issuer/escrow at purchase; issuer → quarterly coupon pool → holders according to snapshot; issuer → principal pool → holders on redemption. Example: `F = 1,000 USDC`, `r = 8%` annually, one token: quarterly coupon = 20 USDC, annual coupon total = 80 USDC, principal = 1,000 USDC. This is illustrative. Manage coupon and principal liabilities separately; never pay more than the reserve.

**6. Risks and security (0.2 points):** Issuer insolvency (a smart contract cannot create funds), transfers around record dates, duplicate coupon claims/redemptions, rounding errors, KYC/securities law and custody. Use snapshots, paid-state tracking, burn/lock on settlement, CEI/SafeERC20, multisig, immutable schedules, audits and off-chain default/restructuring mechanisms under the legal bond agreement.
