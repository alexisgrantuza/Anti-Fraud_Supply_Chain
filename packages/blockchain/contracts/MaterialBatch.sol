// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// @title MaterialBatchRegistry
/// @notice Anchors off-chain batch metadata via content hash, manages status and delivery events
/// @dev Stores minimal data on-chain. Full metadata and certificates live off-chain (e.g., IPFS). Use events for indexing.
contract MaterialBatchRegistry is AccessControl {
    // ============ Roles ============
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    bytes32 public constant SUPPLIER_ROLE = keccak256("SUPPLIER_ROLE");

    // ============ Types ============
    enum Status {
        Created,
        InTransit,
        Delivered,
        Accepted,
        Rejected,
        OnHold
    }

    struct Batch {
        address supplier;      // Supplier wallet (owner of batch)
        string batchNumber;    // Human-readable ID from supplier system
        bytes32 batchHash;     // Hash of normalized off-chain JSON (incl. certificate file hashes)
        uint64 createdAt;      // Block timestamp when created
        Status status;         // Current status
    }

    // ============ Storage ============
    uint256 public nextBatchId = 1;
    mapping(uint256 => Batch) private _batches;            // batchId => Batch
    mapping(address => uint256[]) private _batchesBySupplier; // supplier => batchIds

    // ============ Events ============
    event SupplierAdded(address indexed account);
    event SupplierRemoved(address indexed account);

    event BatchRegistered(
        uint256 indexed batchId,
        address indexed supplier,
        string batchNumber,
        bytes32 batchHash,
        uint64 createdAt
    );

    event StatusUpdated(
        uint256 indexed batchId,
        Status previous,
        Status current,
        uint64 timestamp
    );

    event DeliveryRecorded(
        uint256 indexed batchId,
        address indexed receiver,
        bytes32 deliveryHash, // hash of delivery metadata (e.g., photo/signature JSON)
        uint64 timestamp
    );

    // ============ Modifiers ============
    modifier onlyAdmin() {
        require(hasRole(ADMIN_ROLE, msg.sender), "Not admin");
        _;
    }

    modifier onlySupplier() {
        require(hasRole(SUPPLIER_ROLE, msg.sender), "Not supplier");
        _;
    }

    modifier onlyBatchSupplier(uint256 batchId) {
        require(_batches[batchId].supplier != address(0), "Batch not found");
        require(_batches[batchId].supplier == msg.sender || hasRole(ADMIN_ROLE, msg.sender), "Not batch supplier or admin");
        _;
    }

    // ============ Constructor ============
    constructor(address admin) {
        require(admin != address(0), "Admin required");
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(ADMIN_ROLE, admin);
    }

    // ============ Admin / Supplier Management ============
    function addSupplier(address account) external onlyAdmin {
        _grantRole(SUPPLIER_ROLE, account);
        emit SupplierAdded(account);
    }

    function removeSupplier(address account) external onlyAdmin {
        _revokeRole(SUPPLIER_ROLE, account);
        emit SupplierRemoved(account);
    }

    // ============ Batch Lifecycle ============
    /// @notice Register a new batch. Off-chain metadata must compute to batchHash.
    /// @param batchNumber Human-readable batch number
    /// @param batchHash Hash of normalized off-chain JSON (metadata + certificate file hashes)
    /// @return batchId Newly assigned batch id
    function registerBatch(string calldata batchNumber, bytes32 batchHash) external onlySupplier returns (uint256 batchId) {
        require(bytes(batchNumber).length > 0, "batchNumber required");
        require(batchHash != bytes32(0), "batchHash required");

        batchId = nextBatchId++;
        Batch storage b = _batches[batchId];
        b.supplier = msg.sender;
        b.batchNumber = batchNumber;
        b.batchHash = batchHash;
        b.createdAt = uint64(block.timestamp);
        b.status = Status.Created;

        _batchesBySupplier[msg.sender].push(batchId);

        emit BatchRegistered(batchId, msg.sender, batchNumber, batchHash, b.createdAt);
    }

    /// @notice Update status of a batch (supplier or admin)
    function updateStatus(uint256 batchId, Status newStatus) external onlyBatchSupplier(batchId) {
        Status prev = _batches[batchId].status;
        _batches[batchId].status = newStatus;
        emit StatusUpdated(batchId, prev, newStatus, uint64(block.timestamp));
    }

    /// @notice Record a delivery event (receiver confirmation off-chain, hash anchored on-chain)
    /// @param batchId Target batch id
    /// @param receiver Receiver wallet (could be contractor/inspector)
    /// @param deliveryHash Hash of delivery evidence JSON (photo/signature/time/location)
    function recordDelivery(uint256 batchId, address receiver, bytes32 deliveryHash) external onlyBatchSupplier(batchId) {
        require(receiver != address(0), "receiver required");
        require(deliveryHash != bytes32(0), "deliveryHash required");
        emit DeliveryRecorded(batchId, receiver, deliveryHash, uint64(block.timestamp));
    }

    // ============ Views / Verification ============
    function getBatch(uint256 batchId) external view returns (
        address supplier,
        string memory batchNumber,
        bytes32 batchHash,
        uint64 createdAt,
        Status status
    ) {
        Batch storage b = _batches[batchId];
        require(b.supplier != address(0), "Batch not found");
        return (b.supplier, b.batchNumber, b.batchHash, b.createdAt, b.status);
    }

    function getBatchesBySupplier(address supplierAddr) external view returns (uint256[] memory) {
        return _batchesBySupplier[supplierAddr];
    }

    function verifyBatchHash(uint256 batchId, bytes32 providedHash) external view returns (bool) {
        Batch storage b = _batches[batchId];
        require(b.supplier != address(0), "Batch not found");
        return b.batchHash == providedHash;
    }
}

