from enum import Enum

class LotStatus(str, Enum):
    SEALED = "SEALED" # Inventory remains stored
    OPENED = "OPENED" # Inventory is currently being consumed
    EXHAUSTED = "EXHAUSTED" # Inventory ran out normally
