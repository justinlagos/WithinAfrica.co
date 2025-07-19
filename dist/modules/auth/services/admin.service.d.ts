export declare class AdminService {
    private logger;
    constructor();
    private userRepository;
    private visaRepository;
    private rentalRepository;
    getAuthenticatedUser(user: any): Promise<any>;
    updateUser(updateUserDto: any, user: any): Promise<any>;
    fetchStats(): Promise<any>;
}
