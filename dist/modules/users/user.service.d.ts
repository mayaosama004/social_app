export declare class UserService {
    getProfile: (targetUserId: string, currentUserId?: string) => Promise<{
        targetUserId: string;
        currentUserId: string | undefined;
    }>;
    updateProfile: (userId: string, data: Record<string, unknown>) => Promise<{
        userId: string;
    }>;
    toggleFollow: (currentUserId: string, targetUserId: string) => Promise<{
        currentUserId: string;
        targetUserId: string;
    }>;
    searchUsers: (query: string, currentUserId: string) => Promise<{
        query: string;
        currentUserId: string;
        results: never[];
    }>;
    getSuggestions: (currentUserId: string) => Promise<{
        currentUserId: string;
        suggestions: never[];
    }>;
    updatePrivacy: (userId: string, isPrivate: boolean) => Promise<{
        userId: string;
        isPrivate: boolean;
    }>;
}
//# sourceMappingURL=user.service.d.ts.map