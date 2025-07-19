export declare enum SeatFilter {
    Available = "Available",
    Selected = "Selected",
    Taken = "Taken"
}
export declare class SeatSelectionDto {
    filter: SeatFilter;
    selectedSeats?: string[];
}
