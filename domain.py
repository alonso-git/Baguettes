from enum import Enum

class InventoryStartStatus(str, Enum):
    SEALED = "SEALED" # Inventory remains stored
    OPENED = "OPENED" # Inventory is currently being consumed
    EXHAUSTED = "EXHAUSTED" # Inventory ran out normally
