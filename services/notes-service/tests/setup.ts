// Mock environment variables
process.env.NODE_ENV = "test";

// Mock prisma client
const mockPrismaClient = {
    note: {
        create: jest.fn(),
        findUnique: jest.fn(),
        findFirst: jest.fn(),
        findMany: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        count: jest.fn(),
    },

    noteTag: {
        create: jest.fn(),
        findUnique: jest.fn(),
        findMany: jest.fn(),
        deleteMany: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
    $disconnect: jest.fn(),
    $connect: jest.fn(),
};

// Mock the database module
jest.mock("../src/database", () => mockPrismaClient);

// Mock test utils
global.mockPrisma = mockPrismaClient;

// Reset all mocks before each test
beforeEach(() => {
    jest.clearAllMocks();
});

// global data for test
export const testNote = {
    id: "test-note-id",
    userId: "test-user-id",
    title: "Test Note Title",
    content: "This is a test note content",
    isDeleted: false,
    createdAt: new Date("2025-01-01T00:00:00.000Z"),
    updatedAt: new Date("2025-01-01T00:00:00.000Z"),
    noteTags: [],
}

export const testCreateNoteRequest = {
    title: "Test Note Title",
    content: "This is a test note content",
    tagIds: ["test-tag-id-1", "test-tag-id-2"],
}

export const testUpdateNoteRequest = {
    title: "Updated Test Note Title",
    content: "This is an updated test note content",
}

// helper function to reset mocks before each test
export function resetAllMocks() {
    Object.values(mockPrismaClient.note).forEach((mock) => {
        if (jest.isMockFunction(mock)) {
            mock.mockReset();
        }
    });

    Object.values(mockPrismaClient.noteTag).forEach((mock) => {
        if (jest.isMockFunction(mock)) {
            mock.mockReset();
        }
    });
}

declare global {
    var mockPrisma: typeof mockPrismaClient;
}
