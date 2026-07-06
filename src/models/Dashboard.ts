export interface Dashboard {

    score: number;

    grade: string;

    risk: string;

    latestScan?: {

        domain: string;

        date: string;

    };

}