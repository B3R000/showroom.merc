package ge.tsu.mercedes.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class WorkshopInspectionService {

    private static final Logger log = LoggerFactory.getLogger(WorkshopInspectionService.class);

    private final CarService carService;

    public WorkshopInspectionService(CarService carService) {
        this.carService = carService;
    }

    @Scheduled(fixedRateString = "${workshop.inspection-report-rate-ms:60000}")
    public void reportWorkshopInventory() {
        int availableCars = carService.findAll().size();
        log.info("Mercedes workshop inventory check completed. Available cars: {}", availableCars);
    }
}